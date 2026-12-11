---
title: "Agents in production: autonomy is not the absence of control"
date: 2026-12-11
description: "Permissions outside the model, evals on every change and cost limits inside the runtime. What separates a demo agent from one that survives production."
tags: ["ai", "engineering", "architecture"]
---

We spent most of the last few months talking about how to get AI agents to write code, run tasks, use tools and make decisions. Now a different conversation is starting, and it may matter more than all of the others: how do you keep those agents under control once they are in production?

Gartner made a prediction worth paying attention to: over 40% of agentic AI projects will be cancelled by the end of 2027. The main reasons are rising costs, unclear business value and inadequate risk controls.

Notice that this is not a prediction about bad models. It is a prediction about what happens when we try to turn experiments into real operating systems.

And honestly, it makes sense.

Building an agent that works in a demo is one thing. Putting that agent inside a product, with access to real data, tools and resources, is something else entirely.

## The problem starts when the agent gets access

Picture an agent that helps a support team.

At first it only answers questions. Then it gets access to the knowledge base. Then it starts looking up orders, updating customer records, issuing refunds and sending messages.

Each new capability feels like a natural step.

But there is a big difference between an agent that recommends an action and an agent that can execute it.

If it misreads a request, the damage is no longer just a wrong answer. It can be a change in the database, a financial operation, sensitive data sent to the wrong person, or a chain of actions nobody expected.

The problem is not necessarily the intelligence of the model. It is the system that lets that intelligence turn into action.

This is where an idea comes in that should be on the table from day one: *governance by design*.

Instead of bolting controls on once the agent is already running, the architecture is born with clear limits on what it can do, how it can do it and under which conditions.

## Granular permissions are not an implementation detail

One of the most important decisions is to treat agents as entities that need explicit permissions.

It makes little sense to give an agent unrestricted access to every tool in the application and trust the prompt to prevent unwanted behaviour.

Prompts matter, but they are not a security boundary.

You can tell the agent never to delete records. That does not mean it should hold a tool capable of deleting any record.

Authorisation has to live outside the model.

In practice, that means granular permissions:

- A support agent can look up orders, but not change payment details.
- A billing agent can create a payment request, but not confirm a transfer.
- A development agent can open a pull request, but not deploy to production without approval.
- An analytics agent can read aggregated data, but not personal information it does not need.

Restrictions like these reduce the impact of mistakes, and of prompt injection attacks too.

The idea is simple: even if the agent tries something it should not, the infrastructure has to be able to deny it.

That means authentication, authorisation, access scopes, argument validation and policies enforced at the moment the tool runs.

Defining what the agent may do in the system prompt is not enough. It has to be guaranteed in code.

## Evals belong in the development cycle

Another problem is how we usually evaluate agents.

In many projects evaluation is still very manual. Someone tries a few conversations, looks at the output and concludes the agent works.

That can be enough for a prototype. Not for a system that will handle thousands of interactions and take real actions.

Agents are especially hard to test because the same goal can be reached by different paths. A small change to the prompt, the model or the available tools can change the behaviour completely.

That is why evals have to be continuous.

I see this as a natural extension of what we already do with software tests.

Before shipping a change, you need to know whether the agent still solves the problems it should, whether it respects access policies, and whether it has started doing things it did not do before.

Some questions that process should answer:

- Does the agent complete the task within the defined criteria?
- Does it pick the right tool?
- Are the arguments it sends to tools valid?
- Does it respect the permissions it has?
- Does it recognise when it needs a human?
- Does it hold up against malicious instructions?
- Do cost and number of calls stay within acceptable limits?

It is also worth keeping a set of real cases, anonymised where needed, that represent the problems you hit in production.

That set works as a kind of behavioural regression suite.

Every change to the model, the prompt, the tools or the execution flow, you run it again.

It does not prove the agent will never fail. But it stops you from relying only on hope that it keeps working the way it did.

## The cost is not just the model call

There is another point that slips by in early experiments: the operating cost of an agent is far less predictable than a single LLM call.

An agent can call a model, call a tool, analyse the result, call another model, repeat an operation and keep going until it decides it is done.

Add multiple agents, orchestration and external tools, and the bill gets even harder to predict.

A task that looked cheap in development can get expensive at scale.

So limiting consumption should not be a concern for the infrastructure team alone.

The agent runtime itself needs mechanisms to control:

- Maximum number of iterations.
- Limit on tool calls.
- Token budget per run.
- Timeout per task.
- Cost limit per user or workflow.
- Explicit stop conditions.

And the number to watch is cost per completed task, not cost per call.

An agent that spends little per call but needs five attempts to finish a simple operation can cost more than one that spends more tokens and gets it right the first time.

In the end, what matters is the cost of delivering a reliable result.

And that has to be tracked in production, not just estimated during planning.

---

[extremeloop.club](https://extremeloop.club): software engineering community
