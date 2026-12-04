# Between Ask and Answer

**Type:** Field notes  
**Audience:** Curious readers  
**Updated:** 2026-12-04

You ask.  
A reply appears.

Most of the magic is not magic at all — it is a careful loop that guesses **one small piece of text at a time**.

This is a short walk through that loop.

<!-- graphic:request-response -->

---

## The idea in one breath

Tools like ChatGPT are built on a **large language model (LLM)**.

Think of strong phone autocomplete that does not stop after one word. It keeps choosing the next piece until a full reply is ready.

1. Read what you wrote  
2. Guess the next piece  
3. Add it  
4. Guess again  
5. Stop when the reply feels complete  

---

## What happens when you send text

The path looks like this:

1. **You send a prompt**  
2. **Tokenizer** cuts it into tokens  
3. Tokens become **embeddings** (meaning vectors)  
4. Vectors pass through many **layers** full of **weights**  
5. Model outputs scores for the next token  
6. One token is chosen  
7. That token is added to the text  
8. Steps 4–7 repeat until the reply finishes  
9. Tokens are decoded back into normal words  

<!-- graphic:llm-pipeline -->

---

## Step 1 — Tokens

AI does not read a sentence as one blob.  
It cuts text into **tokens**.

**Example:**  
`Book a cab to the airport`  
→ `Book` · `a` · `cab` · `to` · `the` · `airport`

Each token gets an ID number.

<!-- graphic:token-flow -->

---

## Step 2 — Embeddings (meaning map)

Each token ID becomes an **embedding**: a list of numbers that places it on a meaning map.

**Example:**

- `dog` near `puppy`  
- `dog` far from `airplane`  

Close on the map ≈ similar meaning.

---

## Step 3 — Parameters and weights (the heart)

### What they are

A **parameter** (also called a **weight**) is one learned number inside the model.

A “7B model” has about **7 billion** parameters.  
A “70B model” has about **70 billion**.

These numbers are stored in the model file.  
They are the model’s long-term memory of patterns.

### Everyday picture

A huge set of tiny remembered settings — like stars in a night sky the model learned during practice.

- each star = one **weight / parameter**  
- training = placing those stars  
- chat = using the same sky, without redrawing it  

### How weights work inside

Forget heavy math for a moment.

**Picture a clear stamp pad:**

1. Your text becomes **live numbers** (today’s ink)  
2. The model presses them through **saved memory patterns** (the stamps = weights)  
3. Out come **new numbers** (a clearer print)  

That happens again and again:

> live numbers + saved memory → new numbers  

Then those new numbers go to the next step and get stamped again.

Two rooms where this happens a lot:

1. **Attention** — “which words should I listen to?”  
2. **Feed-forward** — “update my notes for this word”  

Do that through many floors (layers), and you get the full model.

**Remember:**

| Thing | Changes while you chat? | Simple meaning |
| --- | --- | --- |
| **Weights** | No | Saved memory settings |
| **Live numbers** | Yes | Today’s signal from your question |
| **KV cache** | Yes | Sticky notes for this chat |

<!-- graphic:weights -->

<!-- graphic:params-inside -->

---

## Step 4 — Attention (spotlight)

In each layer, **attention** asks:

> For the word I’m writing now, which earlier words should I listen to?

**Example prompt:**  
`Is the shop open on Sunday?`

Useful spotlight words: `shop`, `open`, `Sunday`  
Less useful alone: `Is`, `the`, `on`

<!-- graphic:attention -->

---

## Step 5 — Layers stacked

One attention + processing block is one **layer**.  
An LLM stacks many layers (dozens).

- early layers: local patterns  
- deeper layers: bigger meaning  

Then a final head turns the last numbers into scores for the next token.

<!-- graphic:build-anatomy -->

---

## Step 6 — Generate the response (one token loop)

The model does **not** invent the full paragraph at once.

It runs this loop:

1. Score every possible next token  
2. Pick one (sometimes with a little randomness)  
3. Append it  
4. Run again with the longer text  
5. Stop when done  

**Example:**  
Prompt: `Capital of France?`  
Build: `The` → `capital` → `is` → `Paris` → `.`

<!-- graphic:generate-loop -->

That is also why the reply often **appears word by word** on screen.  
The app is showing each new piece as soon as it is chosen.

---

## The desk size (context window)

The model can only “see” a limited amount of text at once.  
That limit is the **context window** — like the size of a desk.

What usually sits on the desk:

- system instructions (how to behave)  
- earlier chat turns  
- your new question  
- any notes/docs the app added  
- room for the reply  

**Example:**  
If the desk is full, older pages may fall off.  
That is why a very long chat can sometimes “forget” something you said at the start.

<!-- graphic:context-desk -->

---

## A little control: safe vs creative

When the model picks the next word, it can play it safe or take a chance.

| Setting vibe | What you get | Good for |
| --- | --- | --- |
| **Safer / colder** | More predictable | Facts, policies, code |
| **More creative / warmer** | More surprise | Brainstorming, drafts |

People often call this **temperature** (and related controls).  
You do not need the math — just know: higher = more adventurous guesses.

<!-- graphic:temperature -->

---

## Training vs inference

<!-- graphic:train-infer -->

| | Training | Inference (chat) |
| --- | --- | --- |
| Goal | Set the weights | Use the weights |
| Weights move? | Yes | No |
| Picture | Study for exam | Take the exam |

<!-- graphic:gradient-nudge -->

When you use ChatGPT, you are almost always in **inference**.

---

## Why answers can be wrong

The model is trained to continue text in a likely way.  
Likely ≠ always true.

**Example:** inventing a store name that sounds real.

Good products reduce this by:

- giving real documents first (**RAG**)  
- letting the model call real tools (calendar, order API)  
- adding safety checks  

---

## Easy mix-ups

| People think | Clearer view |
| --- | --- |
| “It searched the live web” | Not by default — it continues from patterns + whatever you put on the desk |
| “It stores every fact like a database” | It stores patterns in weights, not a perfect filing cabinet |
| “Longer chat = infinite memory” | Limited desk size (context window) |
| “One perfect answer is generated whole” | Built one token at a time |

<!-- graphic:mixups -->

---

## Full product stack (around the model)

<!-- graphic:ai-stack -->

1. Chat screen  
2. Docs / tools / safety  
3. Model weights  
4. Computers (GPUs)  

---

## Words worth keeping

| Term | One-line memory | Everyday picture |
| --- | --- | --- |
| **Prompt** | What you send | Your question |
| **Token** | A small text piece | A luggage tag |
| **Embedding** | Meaning coordinates | A spot on a map |
| **Weight / parameter** | One remembered setting | A star in a learned sky |
| **Live numbers** | Signal for this request | Today’s ink |
| **Attention** | What to focus on | A spotlight |
| **Layer** | One processing floor | A floor in a building |
| **Inference** | Answering with fixed memory | Taking the exam |
| **Training** | Shaping the memory | Studying first |
| **Context window** | How much text fits at once | Desk size |
| **Temperature** | How adventurous next-word picks are | Safe vs creative |
| **RAG** | Look up notes, then answer | Open the right page first |
| **Hallucination** | Smooth but wrong | A fake phone number |

---

## Closing

> Between your ask and the answer, the model is mostly doing one quiet thing: choosing the next small piece of text, again and again, guided by memory it learned earlier.
