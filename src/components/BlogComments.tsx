import { FormEvent, useEffect, useState } from 'react'
import { MessageSquare, Reply, Shield } from 'lucide-react'
import { profile } from '../data/portfolio'
import {
  clearAdminKey,
  fetchComments,
  getAdminKey,
  getCommentProfile,
  postComment,
  postReply,
  saveAdminKey,
  saveCommentProfile,
  type BlogComment,
  type CommentProfile,
} from '../lib/comments'

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function BlogComments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<BlogComment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [userProfile, setUserProfile] = useState<CommentProfile | null>(() => getCommentProfile())
  const [name, setName] = useState(userProfile?.name ?? '')
  const [email, setEmail] = useState(userProfile?.email ?? '')
  const [body, setBody] = useState('')
  const [editingProfile, setEditingProfile] = useState(!userProfile)

  const [adminKey, setAdminKeyState] = useState(() => getAdminKey() ?? '')
  const [adminUnlocked, setAdminUnlocked] = useState(() => Boolean(getAdminKey()))
  const [showAdmin, setShowAdmin] = useState(false)
  const [replyFor, setReplyFor] = useState<string | null>(null)
  const [replyBody, setReplyBody] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const list = await fetchComments(slug)
        if (!cancelled) setComments(list)
      } catch {
        if (!cancelled) setError('Comments are temporarily unavailable.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [slug])

  async function onSubmitComment(e: FormEvent) {
    e.preventDefault()
    setError('')
    const nextName = name.trim()
    const nextEmail = email.trim()
    const nextBody = body.trim()
    if (!nextName || !nextEmail || !nextBody) {
      setError('Name, email, and comment are required.')
      return
    }
    if (!isValidEmail(nextEmail)) {
      setError('Enter a valid email address.')
      return
    }

    setSubmitting(true)
    try {
      const profileData = { name: nextName, email: nextEmail }
      saveCommentProfile(profileData)
      setUserProfile(profileData)
      setEditingProfile(false)
      const list = await postComment({
        slug,
        name: nextName,
        email: nextEmail,
        body: nextBody,
      })
      setComments(list)
      setBody('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not post comment.')
    } finally {
      setSubmitting(false)
    }
  }

  function unlockAdmin(e: FormEvent) {
    e.preventDefault()
    if (!adminKey.trim()) return
    saveAdminKey(adminKey.trim())
    setAdminUnlocked(true)
    setShowAdmin(false)
  }

  function lockAdmin() {
    clearAdminKey()
    setAdminUnlocked(false)
    setAdminKeyState('')
    setReplyFor(null)
  }

  async function onSubmitReply(e: FormEvent, commentId: string) {
    e.preventDefault()
    setError('')
    const key = getAdminKey()
    if (!key) {
      setError('Unlock author tools first.')
      return
    }
    if (!replyBody.trim()) return
    setSubmitting(true)
    try {
      const list = await postReply({
        slug,
        commentId,
        body: replyBody,
        adminKey: key,
      })
      setComments(list)
      setReplyBody('')
      setReplyFor(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not post reply.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare size={16} className="text-[#4CC9F0]" />
          <h2 className="font-display text-xl font-semibold text-white">
            Comments
            <span className="ml-2 font-mono text-sm font-normal text-cyan-100/55">
              {comments.length}
            </span>
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowAdmin((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs text-cyan-100/60 transition-colors hover:text-[#4CC9F0]"
        >
          <Shield size={12} />
          {adminUnlocked ? 'Author' : 'Author tools'}
        </button>
      </div>

      {showAdmin && (
        <div className="mb-6 rounded-xl border border-cyan-300/15 bg-[#0A0E17]/70 p-4">
          {adminUnlocked ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-cyan-100/70">
                Signed in as author — you can reply to comments.
              </p>
              <button
                type="button"
                onClick={lockAdmin}
                className="text-xs text-cyan-100/60 hover:text-white"
              >
                Lock
              </button>
            </div>
          ) : (
            <form onSubmit={unlockAdmin} className="space-y-3">
              <p className="text-sm text-cyan-100/65">
                Enter your author key to reply as {profile.name}.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKeyState(e.target.value)}
                  placeholder="Author key"
                  className="flex-1 rounded-lg border border-cyan-300/20 bg-[#0A0E17] px-3 py-2 text-sm text-white outline-none placeholder:text-cyan-100/35 focus:border-[#4CC9F0]/50"
                />
                <button type="submit" className="rounded-md border border-[#4CC9F0]/40 bg-[#4CC9F0]/10 px-4 py-2 text-sm text-[#9be7ff]">
                  Unlock
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <form onSubmit={onSubmitComment} className="space-y-3 mb-10">
        {(editingProfile || !userProfile) && (
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              maxLength={80}
              className="rounded-lg border border-cyan-300/20 bg-[#0A0E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-cyan-100/35 focus:border-[#4CC9F0]/50"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              maxLength={120}
              className="rounded-lg border border-cyan-300/20 bg-[#0A0E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-cyan-100/35 focus:border-[#4CC9F0]/50"
            />
          </div>
        )}

        {userProfile && !editingProfile && (
          <p className="text-xs text-cyan-100/60">
            Commenting as <span className="text-cyan-100/80">{userProfile.name}</span>
            {' · '}
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="text-[#4CC9F0] hover:underline"
            >
              Change name / email
            </button>
          </p>
        )}

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a comment…"
          required
          rows={4}
          maxLength={2000}
          className="w-full resize-y rounded-lg border border-cyan-300/20 bg-[#0A0E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-cyan-100/35 focus:border-[#4CC9F0]/50"
        />

        {error && <p className="text-sm text-rose-400">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-md border border-[#00FF66]/40 bg-[#00FF66]/10 px-5 py-2.5 text-sm text-[#00FF66] disabled:opacity-60"
        >
          {submitting ? 'Posting…' : 'Post comment'}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-cyan-100/60">Loading comments…</p>
      ) : comments.length === 0 ? (
        <p className="text-sm text-cyan-100/60">No comments yet — start the discussion.</p>
      ) : (
        <ul className="space-y-6">
          {comments.map((c) => (
            <li key={c.id} className="rounded-xl border border-cyan-300/15 bg-[#0A0E17]/70 p-4 md:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-white">{c.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-cyan-100/50">
                    {formatWhen(c.createdAt)}
                  </p>
                </div>
                {adminUnlocked && (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyFor(replyFor === c.id ? null : c.id)
                      setReplyBody('')
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#4CC9F0]"
                  >
                    <Reply size={12} />
                    Reply
                  </button>
                )}
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-cyan-100/75">
                {c.body}
              </p>

              {c.replies?.length > 0 && (
                <ul className="mt-4 space-y-3 border-l border-[#4CC9F0]/25 pl-4">
                  {c.replies.map((r) => (
                    <li key={r.id}>
                      <p className="text-xs font-medium text-[#4CC9F0]">
                        {r.authorName}
                        <span className="ml-2 font-mono font-normal text-cyan-100/50">
                          {formatWhen(r.createdAt)}
                        </span>
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-cyan-100/75">
                        {r.body}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {adminUnlocked && replyFor === c.id && (
                <form onSubmit={(e) => onSubmitReply(e, c.id)} className="mt-4 space-y-2">
                  <textarea
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    placeholder={`Reply as ${profile.name}…`}
                    rows={3}
                    maxLength={2000}
                    className="w-full resize-y rounded-lg border border-[#4CC9F0]/25 bg-[#0A0E17] px-3 py-2 text-sm text-white outline-none placeholder:text-cyan-100/35 focus:border-[#4CC9F0]/50"
                  />
                  <button
                    type="submit"
                    disabled={submitting || !replyBody.trim()}
                    className="rounded-md border border-[#4CC9F0]/40 bg-[#4CC9F0]/10 px-4 py-2 text-sm text-[#9be7ff] disabled:opacity-60"
                  >
                    Post reply
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
