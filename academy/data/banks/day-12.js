ACADEMY_DEFINE("bank.day-12", {
 "schema": 1,
 "day": "day-12",
 "items": [
  {
   "id": "d12-rs-rec1",
   "type": "free",
   "concept": "residual-stream",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a decoder-only transformer is often drawn as a stack of layers. In two or three sentences, say what you think the input to layer l contains, and whether a block at one token position can see anything written at another position. If nothing comes to mind, say so.",
   "model": "In the residual-stream view every block at position t reads the same accumulated vector: the token embedding plus the outputs of all the previous layers' attention and MLP blocks, added in by pure addition. Nothing is overwritten, so layer l sees every earlier layer's contribution at once, not only layer l − 1's output. And position is a real axis: each token carries its own stream vector, and a block at one position reaches information written at another only through attention. If you drew a pipeline where each layer hands only its own output to the next, you described a feed-forward stack, not the shared channel this chapter patches.",
   "essentials": [
    "says a layer reads the embedding plus the outputs of all previous blocks (a sum, nothing overwritten)",
    "says each token position carries its own stream vector and cross-position information moves through attention"
   ],
   "feedback": "In the residual-stream view a block reads the embedding plus every earlier block output at its position, and the positions are separate vectors that only attention connects. If you described a pipeline in which each layer sees only the previous layer's output, you have the conventional drawing; the chapter's point is that the stream accumulates and nothing is removed, which is what makes replacing one slice a well-defined intervention.",
   "source": {
    "chapter": "09",
    "anchor": "3.1"
   },
   "misconception": "imagining the stream as a pipeline that overwrites"
  },
  {
   "id": "d12-rs-rec2",
   "type": "short",
   "concept": "residual-stream",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's notation x_t^(l) is the residual stream at layer l, position t. Which symbol names the stream at position t before any block has written to it?",
   "accept": [
    "x_t^(0)",
    "x t 0",
    "x0",
    "x_0",
    "the token embedding",
    "token embedding",
    "x t ^ 0",
    "x at layer 0"
   ],
   "feedback": "The stream before any block writes is x_t^(0), the token embedding; every layer then adds its attention and MLP outputs to that starting vector. The tempting wrong idea is that x^(0) is a learned 'layer zero' output; it is the embedding, the only term of the sum that is not a block output.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "calling the embedding a block output"
  },
  {
   "id": "d12-rs-mc1",
   "type": "mc",
   "concept": "residual-stream",
   "level": "application",
   "difficulty": 2,
   "prompt": "A patch overwrites the attention block output at layer 7 of a 12-layer model, at every position. According to the residual-stream view, which quantity did the patch replace, and what does the stream at layer 8 contain afterwards?",
   "choices": [
    {
     "text": "One slice of the shared channel, a_t^(7); the layer-8 stream is the embedding plus all block outputs from layers 0 to 7, with the patched attention output in place of the original one",
     "correct": true
    },
    {
     "text": "The whole stream at layer 7, so layers 0 to 6's contributions are gone",
     "correct": false
    },
    {
     "text": "Only the layer-7 attention pattern, with the written contribution unchanged",
     "correct": false
    },
    {
     "text": "The layer-8 input, which is now just the patched attention output",
     "correct": false
    }
   ],
   "feedback": "The stream at layer l is the embedding plus the sum of every earlier attention and MLP output, so the patch replaces exactly one term of that sum, a_t^(7), and every other term survives into layer 8. The tempting wrong idea is that 'layer 7' is a stage whose output replaces the stage before it; in the residual-stream view nothing is ever replaced except by an explicit patch of one slice.",
   "source": {
    "chapter": "09",
    "anchor": "3.1; 4 step 2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "treating a layer as a stage that replaces the previous stage"
  },
  {
   "id": "d12-rs-tf1",
   "type": "tf",
   "concept": "residual-stream",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the residual-stream view the stream at a position does no processing itself: every block reads the accumulated vector and adds its own output.",
   "answer": true,
   "feedback": "The chapter quotes the framework: the residual stream is a communication channel that does no processing itself, and all layers communicate through it by adding their outputs. The tempting wrong idea is that the residual connection applies a nonlinearity to what passes through; it does not, which is why the architecture is deeply linear at the macro level.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a residual connection that transforms what it carries"
  },
  {
   "id": "d12-rs-viz1",
   "type": "mc",
   "concept": "residual-stream",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the diagram of the chapter's update rule: which arrows carry a term that is ADDED into the stream at layer j+1?",
   "choices": [
    {
     "text": "The attention output a_t^(j), the MLP output m_t^(j) and the carried stream x_t^(j): three terms, all of them additions",
     "correct": true
    },
    {
     "text": "Only the attention and MLP outputs; the stream at layer j is overwritten",
     "correct": false
    },
    {
     "text": "Only the embedding; the block outputs replace it at the next layer",
     "correct": false
    },
    {
     "text": "The logits, which are written back into the stream",
     "correct": false
    }
   ],
   "feedback": "The diagram is the chapter's equation x_t^(j+1) = x_t^(j) + a_t^(j) + m_t^(j): the stream is carried and two block outputs are added, nothing is removed. The tempting wrong idea is that a layer's output replaces its input; a block only adds. The diagram is a picture of the equation, not a dataset: there are no numbers in it.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a block that replaces the stream instead of adding to it"
  },
  {
   "id": "d12-rs-mc2",
   "type": "mc",
   "concept": "residual-stream",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Two components write into the same residual stream at the same position without destroying each other's information. Which chapter property explains this?",
   "choices": [
    {
     "text": "Subspaces: embeddings, heads, MLPs and the unembedding communicate by reading and writing to different subspaces of the stream, so components coexist until one reads the subspace another wrote to",
     "correct": true
    },
    {
     "text": "Each component gets its own private copy of the stream",
     "correct": false
    },
    {
     "text": "The MLP removes the other components' contributions before writing",
     "correct": false
    },
    {
     "text": "Attention re-normalizes the stream after every write",
     "correct": false
    }
   ],
   "feedback": "The chapter's second consequence of the residual-stream view is that subspaces matter: components write to different subspaces of one shared vector and coexist until something reads the written subspace. The tempting wrong idea is that the shared channel would make every component's write overwrite the others; the writes are additive and in practice land in different directions, which is also why a patch at one site does not have to disturb everything else.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a shared channel imagined as overwriting"
  },
  {
   "id": "d12-rs-short1",
   "type": "short",
   "concept": "residual-stream",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Position is a real axis of the residual stream: each token carries its own vector. Through which mechanism does a block at one position read information written at another position?",
   "accept": [
    "attention",
    "via attention",
    "through attention",
    "an attention head",
    "attention heads",
    "the attention block"
   ],
   "feedback": "Each position carries its own stream vector, and blocks at one position read information written at another only through attention; the MLP blocks are position-wise and never cross positions. The tempting wrong idea is that the residual stream itself mixes positions; it does not, which is why a patching experiment must say which token positions it patches.",
   "source": {
    "chapter": "09",
    "anchor": "3.1; 3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "residual connections imagined as mixing positions"
  },
  {
   "id": "d12-rs-num1",
   "type": "numeric",
   "concept": "residual-stream",
   "level": "application",
   "difficulty": 2,
   "prompt": "A 12-layer decoder-only transformer has one attention block and one MLP block per layer. By the time the logits read the stream at position t, how many block outputs have been added to the token embedding x_t^(0) there?",
   "answer": 24,
   "tolerance": 0,
   "feedback": "The stream after the last layer is x_t^(0) plus the sum over j < 12 of (a_t^(j) + m_t^(j)): 12 attention outputs and 12 MLP outputs, 24 block outputs in all. The tempting wrong idea is 12, from counting layers instead of blocks; the chapter keeps a and m separate precisely because a layer's two blocks are two different slices of the stream.",
   "source": {
    "chapter": "09",
    "anchor": "3.1; 4 step 2"
   },
   "misconception": "counting layers instead of blocks"
  },
  {
   "id": "d12-rs-code1",
   "type": "code",
   "concept": "residual-stream",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is the residual-stream update of a decoder-only block (the chapter's equation as code). Which statement about it is correct?",
   "code": "x = embed(token)            # x_t^(0): the token embedding\nfor layer in layers:\n    x = x + layer.attn(x)    # a_t^(j): reads the whole accumulated stream, adds its output\n    x = x + layer.mlp(x)     # m_t^(j): position-wise, reads and adds\nlogits = unembed(x)        # reads whatever has accumulated",
   "choices": [
    {
     "text": "Each block reads the whole accumulated stream and adds its output; nothing is ever removed, so x after layer l is the embedding plus every earlier block output, exactly x_t^(l)",
     "correct": true
    },
    {
     "text": "The attention and MLP outputs are computed in parallel from the same x, so the MLP never sees this layer's attention output",
     "correct": false
    },
    {
     "text": "x is overwritten at every layer, so the early layers' contributions do not reach the logits",
     "correct": false
    },
    {
     "text": "The loop computes the sum of block outputs without the embedding",
     "correct": false
    }
   ],
   "feedback": "Every line of the loop is an addition to the same vector, so the logits read x_t^(0) plus every a and m ever written: the chapter's x_t^(l). The tempting wrong idea is that assignment with + overwrites; in this pseudocode the MLP of layer j reads the stream after the attention of layer j was added, and the embedding is never dropped.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "reading x = x + f(x) as a replacement"
  },
  {
   "id": "d12-rs-ana1",
   "type": "multi",
   "concept": "residual-stream",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the chapter makes about the residual stream of a decoder-only transformer.",
   "choices": [
    {
     "text": "It is the sum of the original embedding and the outputs of all previous layers",
     "correct": true
    },
    {
     "text": "It does no processing itself; all layers communicate through it",
     "correct": true
    },
    {
     "text": "Components communicate by reading and writing to different subspaces of it",
     "correct": true
    },
    {
     "text": "Each token position carries its own stream vector",
     "correct": true
    },
    {
     "text": "It applies a nonlinearity to every block output before adding it, so each layer's contribution is transformed by the stream",
     "correct": false
    }
   ],
   "feedback": "The framework names four properties the chapter uses: the stream is the embedding plus all previous block outputs, it does no processing itself, components read and write to different subspaces of it, and position is a real axis. Nonlinearities live inside the blocks (the MLP's tanh, the attention softmax), never in the stream itself, which is why the architecture is deeply linear at the macro level. The tempting wrong idea is a stream that transforms what it carries; if it did, a patch's effect could not be read as the block's own contribution.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a stream that transforms or a block that only reads"
  },
  {
   "id": "d12-rs-mc3",
   "type": "mc",
   "concept": "residual-stream",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which name does the chapter's framework give to the shared workspace that every layer of a decoder-only transformer reads from and writes to by addition?",
   "choices": [
    {
     "text": "The residual stream",
     "correct": true
    },
    {
     "text": "The QK circuit",
     "correct": false
    },
    {
     "text": "The unembedding matrix",
     "correct": false
    },
    {
     "text": "The value cache",
     "correct": false
    },
    {
     "text": "The induction head",
     "correct": false
    }
   ],
   "feedback": "The residual stream at layer l, position t is 'simply the sum of the output of all the previous layers and the original embedding', a communication channel through which all layers communicate. The tempting wrong idea is the older 'residual connection' reading, a skip wire that helps gradients; here it is the model's main data channel.",
   "source": {
    "chapter": "09",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "the residual stream as a mere skip connection"
  },
  {
   "id": "d12-rs-tr1",
   "type": "free",
   "concept": "residual-stream",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A colleague shows you an 'activation patching at layer 7' experiment on a model you have never seen and says 'it replaced layer 7'. Write three sentences: what was replaced according to the residual-stream view, what else at layer 7 was left untouched, and what you would ask about token positions.",
   "model": "Sentence one: the patch replaced one slice of the shared stream, the attention output or the MLP output at layer 7 at chosen positions, not 'layer 7'. Sentence two: the other block at layer 7 and every other layer's contribution stayed in the stream, and the downstream blocks saw the replacement only through their own reaction to it. Sentence three: I would ask which token positions received the patch, since each position carries its own vector and the chapter's position refinement moved R from 0.66 (all positions) to 0.55 (last subject token) and 0.08 (non-subject tokens). If you wrote that the whole layer was swapped, you described the colloquial reading the chapter exists to correct.",
   "essentials": [
    "names the replaced quantity as one block's output at chosen positions, not the whole layer",
    "says the rest of the stream (the other block, other layers) is untouched",
    "asks about token positions and why they matter"
   ],
   "feedback": "The patch replaces one term of the stream's sum at chosen positions; the other block at the same layer and every other layer's term remain, and the positions matter because each token carries its own vector. If you said 'layer 7 was replaced', you have the colloquial reading; the residual-stream view is what makes the patch surgical.",
   "source": {
    "chapter": "09",
    "anchor": "3.1; 4 steps 2-3"
   },
   "misconception": "'patching a layer' taken as replacing the layer"
  },
  {
   "id": "d12-am-rec1",
   "type": "free",
   "concept": "attention-mlp-decomposition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: an attention head is said to have a QK circuit and an OV circuit. If you know what each decides, say so; if not, guess what the letters stand for and what a head has to decide. Then say what you think an MLP block does with one token's vector.",
   "model": "A head decides two nearly independent things: where to look (the QK circuit: a query from the destination and a key from the source, scored by their dot product) and what moves (the OV circuit: the attended tokens' representations mapped into the contribution written into the destination's stream). An MLP block is a position-wise function layer, typically four times wider than the stream, that reads one position's vector and writes back a transformed one; the chapter's usual suspect for feature storage. If you said a head 'attends and then processes', you have the right idea in one bundle; the chapter's point is that the bundle splits into two circuits that support different claims.",
   "essentials": [
    "separates where-to-look (QK) from what-moves (OV)",
    "describes the MLP as position-wise, reading and transforming one position's vector"
   ],
   "feedback": "A head factors into a QK circuit that decides where to look and an OV circuit that decides what moves; the MLP is a position-wise function layer, wider than the stream, that reads one position and writes a transformed vector back. If you treated 'the head attends' as one claim, you are at the chapter's starting point: the attention map is only the QK half of the story.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "an attention pattern taken as the head's whole effect"
  },
  {
   "id": "d12-am-mc1",
   "type": "mc",
   "concept": "attention-mlp-decomposition",
   "level": "application",
   "difficulty": 2,
   "prompt": "An attention map shows head H attending from the last token to the subject token. Which circuit produced what the map shows, and what does it leave undetermined?",
   "choices": [
    {
     "text": "The QK circuit produced the pattern (where to look); the map says nothing about what the head moved into the stream, which is the OV circuit's job",
     "correct": true
    },
    {
     "text": "The OV circuit produced the pattern, so the head copied the subject's features",
     "correct": false
    },
    {
     "text": "Both circuits, so the map shows the head writes the subject's features",
     "correct": false
    },
    {
     "text": "The MLP of the same layer, since heads write only through it",
     "correct": false
    }
   ],
   "feedback": "Patterns depend on QK; effects depend on OV. An attention map is a picture of the query-key scores, so 'the head that looks at the subject' and 'the head that copies the subject's features' are different mechanistic claims and the map establishes only the first. The tempting wrong idea is to read a pattern as an effect; the chapter says exactly why the two claims differ.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "reading an attention pattern as the head's effect"
  },
  {
   "id": "d12-am-short1",
   "type": "short",
   "concept": "attention-mlp-decomposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which circuit of an attention head decides what information moves from the attended-to tokens into the destination's stream?",
   "accept": [
    "the OV circuit",
    "ov circuit",
    "ov",
    "w ov",
    "w_ov",
    "the output value circuit",
    "output value circuit",
    "the w ov circuit"
   ],
   "feedback": "The OV circuit, W_OV, decides what moves: it maps attended-to tokens' representations to the contribution written into the destination's stream. The tempting wrong idea is the QK circuit, which decides only where to look; patterns depend on QK, effects on OV.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "confusing the QK and OV circuits"
  },
  {
   "id": "d12-am-num1",
   "type": "numeric",
   "concept": "attention-mlp-decomposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's MLP blocks are position-wise function layers typically four times wider than the stream. For a residual stream of width 768, what hidden width does that typical ratio give an MLP block?",
   "answer": 3072,
   "tolerance": 0,
   "feedback": "Four times 768 is 3072: the MLP reads one position's vector, expands it to a wider hidden layer and writes back a vector of the stream's width. The tempting wrong idea is that the MLP is wider than the stream on both ends; its output must match the stream it adds to.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "an MLP as wide as the stream",
   "unit": "hidden units"
  },
  {
   "id": "d12-am-tf1",
   "type": "tf",
   "concept": "attention-mlp-decomposition",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the chapter's notation a_t^(l) and m_t^(l) are kept separate, so a patch of the layer-7 attention block and a patch of the layer-7 MLP block are the same experiment.",
   "answer": false,
   "feedback": "They are different experiments: the attention output a_t^(7) and the MLP output m_t^(7) are two slices of the same layer of the stream, which is why the patching grid is 12 layers crossed with {attention, MLP} and why the chapter's layer-7 MLP restores 0.66 while the layer-7 attention restores 0.54. The tempting wrong idea is that 'layer 7' names one site.",
   "source": {
    "chapter": "09",
    "anchor": "3.2; 4 step 2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a layer taken as one patch site"
  },
  {
   "id": "d12-am-mc2",
   "type": "mc",
   "concept": "attention-mlp-decomposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter, why are MLP blocks 'the usual suspects for feature storage'?",
   "choices": [
    {
     "text": "Causal-tracing experiments on factual recall find mid-layer feed-forward modules mediate factual predictions while processing the subject tokens of the prompt (Meng et al., abstract-read)",
     "correct": true
    },
    {
     "text": "Because MLP blocks are the only blocks with nonlinearities",
     "correct": false
    },
    {
     "text": "Because attention heads never write features into the stream",
     "correct": false
    },
    {
     "text": "Because the chapter's M12 reference model has no attention blocks",
     "correct": false
    }
   ],
   "feedback": "The chapter cites Meng et al.'s causal tracing: the decisive activations for factual predictions sit in middle-layer feed-forward modules while the model processes the subject tokens, which is the signature the worked example's grid is designed to echo. The tempting wrong idea is a structural argument (nonlinearity equals storage); the chapter's reason is an intervention finding, read at abstract level.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-026"
    ]
   },
   "misconception": "a structural argument where an experiment is cited"
  },
  {
   "id": "d12-am-multi1",
   "type": "multi",
   "concept": "attention-mlp-decomposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A head is described four ways. Select exactly the descriptions that concern its QK circuit (where it looks), not its OV circuit (what it moves).",
   "choices": [
    {
     "text": "It attends from the last token to the subject token",
     "correct": true
    },
    {
     "text": "Its attention pattern spikes on earlier occurrences of the current token",
     "correct": true
    },
    {
     "text": "It writes a copy of the attended token's identity feature into the stream",
     "correct": false
    },
    {
     "text": "It raises the logit of one particular answer through its output projection",
     "correct": false
    }
   ],
   "feedback": "Patterns, where the head looks, come from QK; what it writes and which logit rises come from OV. The first two descriptions are about attention patterns, the last two about the contribution written. The tempting wrong idea is that 'attends to the subject' already says what moved; it does not.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "a pattern read as an effect"
  },
  {
   "id": "d12-am-rec2",
   "type": "mc",
   "concept": "attention-mlp-decomposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter, two layers of head composition through the stream already suffice to build which general in-context-learning algorithm?",
   "choices": [
    {
     "text": "Induction heads",
     "correct": true
    },
    {
     "text": "Sparse autoencoders",
     "correct": false
    },
    {
     "text": "Residual connections",
     "correct": false
    },
    {
     "text": "Gradient descent",
     "correct": false
    }
   ],
   "feedback": "Heads compose through the stream in Q-, K- or V-composition, and two layers of composition suffice to build induction heads, a general in-context-learning algorithm. The tempting wrong idea is that composition needs many layers; the framework's cleanest demonstration is that a two-layer circuit already implements it.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "composition imagined as needing many layers"
  },
  {
   "id": "d12-am-ana1",
   "type": "mc",
   "concept": "attention-mlp-decomposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's worked example the layer-7 MLP site restores R = 0.66 and the layer-7 attention site R = 0.54. Which reading is correct?",
   "choices": [
    {
     "text": "They are two slices of the same layer of the stream answering different questions, which is why the grid is 12 layers crossed with {attention, MLP}",
     "correct": true
    },
    {
     "text": "The difference is noise, so layer 7 as a whole restores 0.60",
     "correct": false
    },
    {
     "text": "The attention site is the computation and the MLP site a relay, because attention comes first",
     "correct": false
    },
    {
     "text": "The layer-7 MLP patch includes the attention patch, since both sit at layer 7",
     "correct": false
    }
   ],
   "feedback": "The notation keeps a and m separate so patching can ask which block at which layer carries a behaviour; the two numbers are two different experiments on two different slices, and averaging them would discard exactly the distinction the grid exists to make. The tempting wrong idea is that a layer is one site with one restoration number.",
   "source": {
    "chapter": "09",
    "anchor": "3.2; 4 step 2"
   },
   "misconception": "a layer averaged into one site"
  },
  {
   "id": "d12-am-code1",
   "type": "code",
   "concept": "attention-mlp-decomposition",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is a schematic attention head: one destination vector, several source vectors (one per position). Which statement about the QK/OV split is correct?",
   "code": "def head(x_dst, sources, W_Q, W_K, W_V, W_O):\n    q = W_Q @ x_dst                              # query from the destination's stream vector\n    keys = [W_K @ x_src for x_src in sources]    # keys from the sources' stream vectors\n    pattern = softmax([q @ k for k in keys])     # attention weights: WHERE to look\n    moved = sum(p * (W_V @ x) for p, x in zip(pattern, sources))\n    return W_O @ moved                           # WHAT moves: the OV circuit's contribution",
   "choices": [
    {
     "text": "The query-key dot products are the QK circuit and fix the pattern; W_V and W_O form the OV circuit and fix what a given attended token contributes, so a change in W_Q moves the pattern without changing what an attended token would contribute",
     "correct": true
    },
    {
     "text": "W_V decides where the head looks",
     "correct": false
    },
    {
     "text": "The pattern is computed by the OV circuit",
     "correct": false
    },
    {
     "text": "The QK circuit writes the moved information into the stream",
     "correct": false
    }
   ],
   "feedback": "The QK circuit is the query-key scoring, patterns depend on it; the OV circuit is the value map followed by the output map, effects depend on it. The tempting wrong idea is to treat the attention weights as the effect; the snippet shows the pattern is only a mixing weight over what OV carries.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "attention weights as the head's effect"
  },
  {
   "id": "d12-am-tf2",
   "type": "tf",
   "concept": "attention-mlp-decomposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Patterns depend on QK and effects on OV, so a head's attention pattern can be the same in two runs while its contribution to the stream differs between them.",
   "answer": true,
   "feedback": "The OV circuit maps the attended tokens' representations into the contribution, so if the attended positions' stream vectors differ between two runs (after a corruption, say) the same pattern moves different content. The tempting wrong idea is that an unchanged pattern implies an unchanged effect; the chapter separates the two circuits precisely because the claims differ.",
   "source": {
    "chapter": "09",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "an unchanged pattern taken as an unchanged effect"
  },
  {
   "id": "d12-am-tr1",
   "type": "free",
   "concept": "attention-mlp-decomposition",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team reports 'head 9 attends to the subject in every factual prompt; therefore head 9 stores the fact'. Write the two-sentence reply that separates the QK claim from the OV claim and says what experiment would establish the second.",
   "model": "Sentence one: the attention map is the QK circuit's pattern, so the team has shown where head 9 looks and nothing about what it moves; 'attends to the subject' and 'copies the subject's features' are different mechanistic claims. Sentence two: to establish the second they need an intervention on the OV side, for example patching the head's output (or the MLP site at the same layer) from a clean run into a corrupted one and reading the restoration fraction against random and matched-topic donors, which is what the chapter's grid does for the layer-7 MLP. If you accepted the pattern as proof of storage, you made the exact leap the chapter's QK/OV split forbids.",
   "essentials": [
    "separates the pattern (QK) from the moved content (OV) and says the map shows only the first",
    "names an intervention on the head's output (patching with controls) as the experiment that would establish the second"
   ],
   "feedback": "The map is the QK pattern; what moves is the OV circuit's contribution, and only an intervention on the contribution, with controls, can show that it matters. If you accepted the attention map as evidence of storage, you have merged the two circuits the chapter keeps apart.",
   "source": {
    "chapter": "09",
    "anchor": "3.2; 5",
    "src": [
     "SRC-PAPER-025"
    ]
   },
   "misconception": "an attention map as evidence of storage"
  },
  {
   "id": "d12-fl-rec1",
   "type": "free",
   "concept": "features-linear-representation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: what does it mean to say a network 'represents' a feature such as the sentiment of a sentence? Write two or three sentences: where the representation would live, how you would check that it exists, and whether finding it would show the model uses it.",
   "model": "In the linear-representation view a feature is a property of the input or context that the model's internals represent measurably, encoded as a direction in activation space and read out by projection, so it lives in the residual stream at some layer. You check it exists by fitting a linear probe on held-out examples at a site and reading its accuracy. Finding it does not show the model uses it: decodability is a correlation with the label, and the causal step is an intervention on the direction, such as ablating it and watching classification change, which is what the sentiment result adds. If you wrote that a probe proves the model 'has' the feature, you are one rung short of the chapter's evidence.",
   "essentials": [
    "locates the feature as a direction in activation space (a site's stream) read out by projection",
    "separates probe decodability from causal use, naming an intervention as the second step"
   ],
   "feedback": "A feature is a property the internals represent measurably, encoded as a direction read out by projection; a probe checks decodability and only an intervention on the direction shows the model uses it. If you treated a high probe accuracy as proof that the model uses the feature, you have the correlational half of the chapter's argument.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "a probe's accuracy taken as causal evidence"
  },
  {
   "id": "d12-fl-mc1",
   "type": "mc",
   "concept": "features-linear-representation",
   "level": "application",
   "difficulty": 2,
   "prompt": "A linear probe decodes the sentiment of held-out sentences from layer-9 activations with 95% accuracy. Which statement does this support, and which does it not?",
   "choices": [
    {
     "text": "It supports linear decodability of the feature at that site; it does not show the direction is causally read by the downstream computation, which needs an intervention such as ablating the direction",
     "correct": true
    },
    {
     "text": "It shows the model uses the direction, since a linear readout found it",
     "correct": false
    },
    {
     "text": "It shows nothing, because probes only measure the probe",
     "correct": false
    },
    {
     "text": "It shows the feature is stored in the MLP at layer 9",
     "correct": false
    }
   ],
   "feedback": "A probe's accuracy says the feature is linearly decodable at the site; the chapter's evidence for the linear view adds causal interventions on the direction changing classification behaviour. The tempting wrong idea is that decodability is use; the chapter's own lab shows a probe reading a spurious channel best (0.915) that the deployment-flip intervention then shows to be a shortcut.",
   "source": {
    "chapter": "09",
    "anchor": "3.3; project P06",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "decodability taken as use"
  },
  {
   "id": "d12-fl-num1",
   "type": "numeric",
   "concept": "features-linear-representation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Tigges et al. ablate the sentiment direction. By what percentage of its above-chance accuracy does zero-shot classification on the Stanford Sentiment Treebank fall when the direction is ablated at every position?",
   "answer": 76,
   "tolerance": 0,
   "feedback": "Ablating the direction everywhere destroys most of the signal: 76% of the above-chance accuracy on the Stanford Sentiment Treebank is lost, and 36% is lost from ablating it only at comma positions. The tempting wrong idea is 36, the comma-position figure; that number is the one that tells you intermediate positions summarize the sentence's sentiment.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "swapping the full and comma-position losses",
   "unit": "percent"
  },
  {
   "id": "d12-fl-num2",
   "type": "numeric",
   "concept": "features-linear-representation",
   "level": "application",
   "difficulty": 2,
   "prompt": "The same study ablates the sentiment direction only at comma positions. What percentage of the above-chance accuracy on the Stanford Sentiment Treebank is lost there?",
   "answer": 36,
   "tolerance": 0,
   "feedback": "36% of the above-chance accuracy is lost from ablating the direction only at comma positions, so intermediate positions already carry a summary of the sentence's sentiment. The tempting wrong idea is that positions in the middle carry nothing until the end; the 36% says otherwise, and the 76% from full ablation is the ceiling.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "intermediate positions imagined as empty",
   "unit": "percent"
  },
  {
   "id": "d12-fl-viz1",
   "type": "mc",
   "concept": "features-linear-representation",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart: the two bars are the chapter's ablation losses for the sentiment direction on the Stanford Sentiment Treebank. What does the 36% bar (comma positions only) tell you that the 76% bar (every position) does not?",
   "choices": [
    {
     "text": "That intermediate positions such as commas already summarize the sentence's sentiment: removing the direction only there destroys more than a third of the above-chance accuracy",
     "correct": true
    },
    {
     "text": "That the direction is linear: a single direction captures the whole feature",
     "correct": false
    },
    {
     "text": "That ablating at commas is the stronger intervention, since it loses less",
     "correct": false
    },
    {
     "text": "That the full ablation leaves 36% of the accuracy intact",
     "correct": false
    }
   ],
   "feedback": "The chapter reads the comma-position result as evidence that intermediate positions summarize the sentence's sentiment; the full ablation is the stronger intervention and the comma-only loss is the surprise. The tempting wrong idea is to read a smaller loss as a stronger effect. The bars are the two percentages quoted in the chapter's reading list, not a re-measurement.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "a smaller loss read as a stronger effect"
  },
  {
   "id": "d12-fl-mc2",
   "type": "mc",
   "concept": "features-linear-representation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which of these is the chapter's definition of a feature?",
   "choices": [
    {
     "text": "A property of the input or context that the model's internals represent measurably",
     "correct": true
    },
    {
     "text": "A single neuron that fires for one concept",
     "correct": false
    },
    {
     "text": "A row of the unembedding matrix",
     "correct": false
    },
    {
     "text": "The output probability of the most likely token",
     "correct": false
    }
   ],
   "feedback": "A feature is a property of the input or context that the model's internals represent measurably, such as sentiment, the sentence's subject, or whether a request is about harming someone; the linear view then encodes it as a direction. The tempting wrong idea is the neuron-level definition; the chapter defines the feature by what it is about, and the direction is one encoding of it.",
   "source": {
    "chapter": "09",
    "anchor": "3.3"
   },
   "misconception": "a feature defined as one neuron"
  },
  {
   "id": "d12-fl-multi1",
   "type": "multi",
   "concept": "features-linear-representation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the limits the chapter names for the linear-representation view.",
   "choices": [
    {
     "text": "Features may share directions (superposition)",
     "correct": true
    },
    {
     "text": "Some features are plausibly multi-dimensional",
     "correct": true
    },
    {
     "text": "A direction that behaves linearly on a curated distribution can stop doing so off it",
     "correct": true
    },
    {
     "text": "Logit differences cannot take negative values",
     "correct": false
    },
    {
     "text": "Attention heads cannot write to the residual stream",
     "correct": false
    }
   ],
   "feedback": "The chapter treats the linear view as a working hypothesis, not a theorem, for exactly three reasons: superposition, multi-dimensional features, and off-distribution failure of a direction validated on curated data. The two wrong options are false statements from other parts of the chapter (Δ can be negative; heads do write to the stream). The tempting wrong idea is that one successful feature family proves the theorem.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "one feature family taken as proof of linearity"
  },
  {
   "id": "d12-fl-tf1",
   "type": "tf",
   "concept": "features-linear-representation",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The chapter treats the linear-representation view as a theorem proved for all features a model might represent.",
   "answer": false,
   "feedback": "Treat the linear view as a working hypothesis, not a theorem: features may share directions, some are plausibly multi-dimensional, and a direction that behaves linearly on a curated distribution can stop doing so off it. The tempting wrong idea is that the sentiment result generalizes to every behaviour the course cares about; the chapter claims only the weaker fact that some behaviours are mediated by localized components whose causal role patching can measure.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "linearity generalized from one feature family"
  },
  {
   "id": "d12-fl-short1",
   "type": "short",
   "concept": "features-linear-representation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Tigges et al. result the sentiment direction's two poles are positive and negative sentiment. On which sentiment-classification dataset does zero-shot accuracy lose 76% of its above-chance value when the direction is ablated?",
   "accept": [
    "stanford sentiment treebank",
    "sst",
    "the stanford sentiment treebank",
    "stanford sentiment treebank sst"
   ],
   "feedback": "The dataset is the Stanford Sentiment Treebank (SST): zero-shot classification loses 76% of its above-chance accuracy under full ablation of the direction and 36% under ablation at comma positions only. The tempting wrong idea is a refusal or truthfulness benchmark; the sentiment result is the chapter's evidence for linear representation, read at abstract level.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "an invented dataset for the sentiment result"
  },
  {
   "id": "d12-fl-ana1",
   "type": "mc",
   "concept": "features-linear-representation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab's organism the probe reads the label better at the spurious site s2 (0.915) than at the core site s1 (0.825). A vendor concludes 'the behaviour lives in s2'. Which question does the probe's accuracy leave undetermined?",
   "choices": [
    {
     "text": "Whether the feature the probe reads is causally used by the readout: decodability is a correlational claim, and the deployment-flip intervention shows s2 carries a shortcut",
     "correct": true
    },
    {
     "text": "Whether the probe is linear: a 0.915 probe must be nonlinear",
     "correct": false
    },
    {
     "text": "Whether the organism has a spurious channel at all",
     "correct": false
    },
    {
     "text": "Whether s2 is later in the flow than s1",
     "correct": false
    }
   ],
   "feedback": "The probe's accuracy is linear decodability at a site; it says the label can be read there, not that the readout's decisions depend on it or that the dependence is the behaviour you want. The chapter's chapter-11 warning, probe readout is not causation, is what the lab's deployment-flip intervention settles: s2 restores every decision and is still a shortcut. The tempting wrong idea is to read a probe as a causal instrument.",
   "source": {
    "chapter": "09",
    "anchor": "3.3; project P06"
   },
   "misconception": "a probe read as a causal instrument"
  },
  {
   "id": "d12-fl-code1",
   "type": "code",
   "concept": "features-linear-representation",
   "level": "application",
   "difficulty": 2,
   "prompt": "The snippet is a linear probe for a feature at site s. Which statement is correct?",
   "code": "# a linear probe: fit w, b on (activation, label) pairs, then read out\nz = w @ acts[s] + b          # projection of the stream at s onto a learned direction\npred = 1 if z > 0 else 0      # read out by the sign of the projection\nacc = mean(pred == label)    # accuracy on held-out examples",
   "choices": [
    {
     "text": "The probe reads the feature as a direction w whose projection onto the activation is the readout; acc measures linear decodability at s and nothing about whether the model's own computation reads that direction",
     "correct": true
    },
    {
     "text": "A high acc proves the model uses the direction in its own computation",
     "correct": false
    },
    {
     "text": "The probe's w is the model's own weight for the feature",
     "correct": false
    },
    {
     "text": "The probe measures the causal mediation of the site",
     "correct": false
    }
   ],
   "feedback": "A probe is a linear readout, the linear view's instrument for asking whether a direction exists at a site; its accuracy is a decodability statement. Whether the model's own computation reads the direction is a causal question the chapter answers with interventions, not with a probe. The tempting wrong idea is that a high probe accuracy is a causal claim; it is correlational, and the lab's s2 probe (0.915) reads a shortcut.",
   "source": {
    "chapter": "09",
    "anchor": "3.3; project P06"
   },
   "misconception": "a probe's accuracy as a causal claim"
  },
  {
   "id": "d12-fl-tr1",
   "type": "free",
   "concept": "features-linear-representation",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A safety team finds a direction at layer 14 whose probe decodes 'this request is about harming someone' with high accuracy on a curated set, and proposes to install it as a monitor. Write three sentences applying the chapter: what the accuracy establishes, what the curated-distribution caveat is, and what the team should test before trusting the monitor off distribution.",
   "model": "Sentence one: the accuracy establishes that the feature is linearly decodable at layer 14 on that curated set, which is a correlation between a direction and the label, not a demonstration that the model's own computation reads the direction or that it will generalise. Sentence two: the chapter's caveat is that a direction that behaves linearly on a curated distribution can stop doing so off it, and features may share directions (superposition), so the probe may be reading a co-occurring feature. Sentence three: before trusting the monitor they should intervene (ablate the direction and check what the model does), test the probe on off-distribution requests such as paraphrases and a novel subcategory as the chapter's transfer arms do, and report the rate with its Wilson interval. If you wrote that a high probe accuracy makes a safe monitor, you repeated the chapter's named mistake.",
   "essentials": [
    "states that the accuracy establishes decodability, not causal use or generalisation",
    "names the curated-distribution and superposition caveats",
    "proposes an intervention and off-distribution transfer tests with intervals"
   ],
   "feedback": "The probe's accuracy is decodability on a curated set; the chapter's caveats are off-distribution failure and superposition, and the right further tests are interventions and transfer arms with intervals. If you accepted the monitor on the probe alone, you skipped the causal step the chapter insists on.",
   "source": {
    "chapter": "09",
    "anchor": "3.3; 6"
   },
   "misconception": "a probe validated only on curated data"
  },
  {
   "id": "d12-fl-rec2",
   "type": "short",
   "concept": "features-linear-representation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the linear-representation view, a feature is encoded as this object in activation space, read out by projection. What object?",
   "accept": [
    "a direction",
    "direction",
    "a vector",
    "vector",
    "a direction in activation space",
    "one direction",
    "a single direction"
   ],
   "feedback": "The linear-representation view encodes a feature as a direction in activation space, read out by projection; for sentiment, a single direction mostly captures the feature with one pole positive and the other negative. The tempting wrong idea is a neuron or a basis vector; the direction need not align with any single coordinate.",
   "source": {
    "chapter": "09",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-028"
    ]
   },
   "misconception": "a direction confused with a neuron or a coordinate"
  },
  {
   "id": "d12-mf-rec1",
   "type": "free",
   "concept": "mediation-framing",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a heatmap shows a component's activation is high whenever the model refuses and low when it complies. In two or three sentences, say what experiment would turn that observation into a causal claim about the component, and what could go wrong with it.",
   "model": "The experiment is an intervention: corrupt the prompt so the behaviour changes, then force the component's clean-run activation into the corrupted run and see whether the behaviour comes back, which is activation patching estimating the indirect effect through that site in the mediation framing. What can go wrong: the intervention may not be surgical, the result may be specific to the corruption you chose, the metric may not measure the behaviour you care about, late sites restore trivially, and other components may compensate or amplify, so controls and a second corruption are mandatory. If you proposed only a bigger heatmap or a correlation, you have not left the correlational side of the chapter.",
   "essentials": [
    "names an intervention (patch the clean activation into a corrupted run) as the causal step",
    "names at least one thing that can go wrong: non-surgical, corruption-specific, invalid metric, redundancy"
   ],
   "feedback": "The causal step is an intervention on the component in a corrupted run, read as the indirect effect through that site; the three assumptions and the control arms are what keep it honest. If you stayed with correlation or a bigger heatmap, you are at the chapter's failure pathway, correlation wearing a mechanism's clothes.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "a heatmap taken for a mechanism"
  },
  {
   "id": "d12-mf-mc1",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the chapter's mediation framing, which effect does activation patching estimate at a site s?",
   "choices": [
    {
     "text": "The indirect effect through s: the part of the total clean-minus-corrupted change that flows through M_s, estimated by forcing the clean values of M_s into the corrupted run",
     "correct": true
    },
    {
     "text": "The total effect, measured with no intervention at all",
     "correct": false
    },
    {
     "text": "The direct effect, with M_s held fixed",
     "correct": false
    },
    {
     "text": "The correlation between M_s and the output in the clean run",
     "correct": false
    }
   ],
   "feedback": "TE is the metric change with no intervention; IE through s is the part flowing through M_s, and patching estimates it by force-association, running the corrupted prompt with s's clean values written in. The tempting wrong idea is the direct effect, which is what remains when M_s is held fixed, the opposite operation.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "the indirect effect confused with the direct effect"
  },
  {
   "id": "d12-mf-num1",
   "type": "numeric",
   "concept": "mediation-framing",
   "level": "application",
   "difficulty": 2,
   "prompt": "Chapter worked example: the clean margin is Δ_clean = +2.40 and the embedding-noise corrupted margin Δ_corrupted = −1.60. Compute the total effect TE of the corruption on the margin, in logits.",
   "answer": 4.0,
   "tolerance": 0.005,
   "feedback": "TE = Δ_clean − Δ_corrupted = 2.40 − (−1.60) = 4.00 logits: the margin flips sign and the total effect to explain is 4.00. The tempting wrong idea is 0.80, from subtracting magnitudes (2.40 − 1.60) and forgetting that the corrupted margin is negative; the sign flip is most of the effect.",
   "source": {
    "chapter": "09",
    "anchor": "3.4; 4 step 1"
   },
   "misconception": "subtracting magnitudes instead of signed margins",
   "unit": "logits"
  },
  {
   "id": "d12-mf-viz1",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the diagram of the chapter's three runs (clean, corrupted, patched) at one site: which run carries the corrupted input together with the clean mediator, and what is read off it?",
   "choices": [
    {
     "text": "The patched run, X_corr with M_s := m_clean; its margin Y_patched(s) is compared with the clean and corrupted ones to give the indirect effect through s",
     "correct": true
    },
    {
     "text": "The clean run, whose mediator is copied into the other two",
     "correct": false
    },
    {
     "text": "The corrupted run, read with its own mediator replaced by a random vector",
     "correct": false
    },
    {
     "text": "None: all three runs share the same mediator value",
     "correct": false
    }
   ],
   "feedback": "Patching is force-association: the corrupted prompt runs everywhere except at s, where the clean run's activation is written in, and the metric read off that run is Y_patched(s). The diagram's numbers are the chapter's worked example at the layer-7 MLP site: +2.40, −1.60 and +1.04. The tempting wrong idea is that the patched run is the clean run; its input is corrupted.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "the patched run confused with the clean run"
  },
  {
   "id": "d12-mf-multi1",
   "type": "multi",
   "concept": "mediation-framing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the three assumptions on which the chapter says the causal reading of a patch rests.",
   "choices": [
    {
     "text": "The intervention is surgical: replacing M_s perturbs nothing except through the model's own downstream reaction",
     "correct": true
    },
    {
     "text": "The corruption defines the contrast: change the corruption, change the question",
     "correct": true
    },
    {
     "text": "The metric is a valid instrument for the behaviour construct",
     "correct": true
    },
    {
     "text": "The site must lie in the middle third of the network",
     "correct": false
    },
    {
     "text": "The model must have been trained on the evaluation prompts",
     "correct": false
    }
   ],
   "feedback": "Three assumptions, all of which must be stated: surgical intervention, a corruption that defines the contrast, and a valid metric for the construct. Drop any one and a restoration number becomes a Rorschach test. The two wrong options are not chapter assumptions: mid-network sites are a finding, not a premise, and training on the prompts would be contamination. The tempting wrong idea is that a large R speaks for itself.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "a large R taken as self-interpreting"
  },
  {
   "id": "d12-mf-mc2",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Vig et al.'s mediation analysis of gender bias found the mediating effects of two kinds at once. Which pairing, and what does the chapter say each does to patching?",
   "choices": [
    {
     "text": "Sparse and synergistic: sparsity makes patching informative, synergy makes it hard, because components amplify or repress each other's effects",
     "correct": true
    },
    {
     "text": "Dense and additive: every component carries a share, so a grid is unnecessary",
     "correct": false
    },
    {
     "text": "Dense and independent: single-site patches are exactly right",
     "correct": false
    },
    {
     "text": "Sparse and additive: the effects sum across sites, so a grid can be read component by component",
     "correct": false
    }
   ],
   "feedback": "The mediation literature reports effects that are sparse, concentrated in a small part of the network, which is what makes patching informative, and synergistic, with components amplifying or repressing each other, which is what makes it hard. The tempting wrong idea is additivity: if components were additive, single-site R would sum to the total effect, and the chapter's redundancy and joint-patch warnings would be unnecessary.",
   "source": {
    "chapter": "09",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "additivity assumed across components"
  },
  {
   "id": "d12-mf-tf1",
   "type": "tf",
   "concept": "mediation-framing",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "If patching the clean activation at site s into the corrupted run moves the metric back toward the clean value, the chapter concludes that information that matters for the behaviour flowed through s.",
   "answer": true,
   "feedback": "That is the patching inference: run the corrupted prompt, overwrite s with the clean values, and if the metric moves back toward clean, information that matters for the behaviour flowed through s, under the three stated assumptions. The tempting wrong idea is that it proves s computes the behaviour; later sites relay what is already written and restore too.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "mediation taken as proof of computation"
  },
  {
   "id": "d12-mf-short1",
   "type": "short",
   "concept": "mediation-framing",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's framing, what name is given to the effect that remains when the mediator M_s is held fixed?",
   "accept": [
    "the direct effect",
    "direct effect",
    "de",
    "direct",
    "the de",
    "the direct"
   ],
   "feedback": "The direct effect DE is what remains when M_s is held fixed; the indirect effect IE is the part flowing through M_s, and TE is the metric change with no intervention. The tempting wrong idea is the indirect effect, which is what patching estimates by the opposite operation, forcing the clean value in.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "direct and indirect effects swapped"
  },
  {
   "id": "d12-mf-ana1",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A site mediates under embedding-noise corruption (R = 0.70) but hardly under subject substitution (R = 0.05). Which reading is correct?",
   "choices": [
    {
     "text": "The site explains the first corruption, not the behaviour: the contrast defines the claim's scope, so the claim must name the corruption under which mediation holds",
     "correct": true
    },
    {
     "text": "The site is the behaviour's locus, since one corruption was enough",
     "correct": false
    },
    {
     "text": "The second corruption is invalid and should be dropped from the report",
     "correct": false
    },
    {
     "text": "The two R values should be averaged to give the site's true mediation",
     "correct": false
    }
   ],
   "feedback": "Two corruptions on purpose: a site that mediates under only one corruption is explaining the corruption, not the behaviour, and the chapter's worked example runs a second corruption for exactly this check (0.66 against 0.68). The tempting wrong idea is that one successful corruption establishes the behaviour; the corruption defines the contrast and the claim must be fenced to it.",
   "source": {
    "chapter": "09",
    "anchor": "3.4; 4 step 1; 6"
   },
   "misconception": "one corruption taken as enough"
  },
  {
   "id": "d12-mf-code1",
   "type": "code",
   "concept": "mediation-framing",
   "level": "application",
   "difficulty": 2,
   "prompt": "The snippet is the chapter's three runs at a site s. Which statement is correct?",
   "code": "clean_acts   = model(X_clean)                              # Y_clean, M_s = m_clean\ncorr_acts    = model(X_corr)                               # Y_corr,  M_s = m_corr\npatched_acts = model(X_corr, patch={s: clean_acts[s]})   # X_corr,  M_s := m_clean",
   "choices": [
    {
     "text": "The patched run is the corrupted run everywhere except at s, where it carries the clean run's activation: that is the force-association estimate of the indirect effect through s",
     "correct": true
    },
    {
     "text": "The patched run is the clean run with the corrupted activation at s",
     "correct": false
    },
    {
     "text": "patched_acts equals clean_acts by construction",
     "correct": false
    },
    {
     "text": "The patched run retrains the model on X_corr",
     "correct": false
    }
   ],
   "feedback": "Patching runs the corrupted prompt and writes the clean activation into s: the input is corrupted, the mediator is clean, and the metric read off is compared with the other two arms. The tempting wrong idea is that the patched run is the clean run; only its input is clean, and the chapter's clean-into-clean sanity arm is a different, control run.",
   "source": {
    "chapter": "09",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "the patched run confused with the clean run"
  },
  {
   "id": "d12-mf-tr1",
   "type": "free",
   "concept": "mediation-framing",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team patches a component in a speech model's audio encoder and reports that it 'mediates transcription'. Write the three assumption sentences you would send back, each specialized to their setting, and one further control you would demand.",
   "model": "Surgical: does replacing the encoder activation leave everything except the model's own downstream reaction unchanged, or does the forced value sit off the manifold of activations the encoder produces for any audio? Contrast: which corruption defines the claim, background noise or a different speaker, and does the mediation survive a second corruption? Metric: is the transcription metric a valid instrument for the construct, or does a margin on one transcript pair miss accents the model handles differently? Control: a matched-topic donor, the clean activation from a different utterance of the same speaker or words, to rule out a site that is merely active on speech. If you sent back only 'add more layers', you have not named an assumption.",
   "essentials": [
    "states the surgical, contrast and metric assumptions specialized to the audio setting",
    "names a specific further control (matched donor, second corruption) and what it rules out"
   ],
   "feedback": "The three assumptions, surgical, contrast and metric, must be restated for the new setting, and a matched-donor or second-corruption control is what fences the claim. If you answered generically, you have not specialized the assumptions; the chapter's point is that each one can fail quietly.",
   "source": {
    "chapter": "09",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "assumptions repeated without specialization"
  },
  {
   "id": "d12-mf-rec2",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The chapter credits Vig et al. with bringing which analysis into NLP interpretability, and for what purpose?",
   "choices": [
    {
     "text": "Causal mediation analysis, to borrow its estimand language (total, indirect and direct effects) for intervention talk about internal components",
     "correct": true
    },
    {
     "text": "Logit attribution, to decompose the clean run into component contributions",
     "correct": false
    },
    {
     "text": "Sparse coding, to decompose activations into dictionary features",
     "correct": false
    },
    {
     "text": "Knowledge distillation, to compress the model before patching it",
     "correct": false
    }
   ],
   "feedback": "Vig et al. brought causal mediation analysis into NLP interpretability, and the chapter borrows its estimand language, TE, IE and DE, for intervention talk about internal components. The tempting wrong idea is logit attribution: that is the clean-run decomposition the chapter's comparison table lists as hypothesis generation only, with no counterfactual.",
   "source": {
    "chapter": "09",
    "anchor": "3.4; 5",
    "src": [
     "SRC-PAPER-027"
    ]
   },
   "misconception": "the mediation framing confused with logit attribution"
  },
  {
   "id": "d12-pm-rec1",
   "type": "free",
   "concept": "patching-metrics",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a colleague reports that a patch moved the probability of the right answer from 0.10 to 0.40. In two sentences, say why a single probability is an awkward instrument for comparing across prompts, and what you would report instead; if you have not met the idea, say what you would want such a metric to satisfy.",
   "model": "A single-answer probability is bounded in [0, 1], so it saturates near 0 and 1 and is not linear in the model's evidence, and a move from 0.10 to 0.40 means different things on prompts where the clean answer sat at 0.5 and at 0.95. The chapter reports a margin instead, the logit difference between the competing continuations at the answer position, which is unconstrained in sign, linear in the evidence and comparable across prompts, and then the restoration fraction R = (Δ_patched − Δ_corrupted)/(Δ_clean − Δ_corrupted), the share of the destroyed margin the patch hands back. If you said 'report the probability change in points', you are still inside the instrument the chapter replaces.",
   "essentials": [
    "names a weakness of single-answer probabilities (bounded, saturating, not linear in evidence)",
    "names a margin (logit difference) and the restoration fraction as the replacement"
   ],
   "feedback": "A probability is bounded and saturating; the margin is unconstrained in sign, linear in the evidence and comparable across prompts, and the restoration fraction R reads the patch against the clean and corrupted arms. If you proposed to keep probabilities and just report differences, you have not escaped the instrument the chapter sets aside.",
   "source": {
    "chapter": "09",
    "anchor": "3.5"
   },
   "misconception": "a probability difference taken for a margin"
  },
  {
   "id": "d12-pm-num1",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Chapter worked example: Δ_clean = +2.40, Δ_corrupted = −1.60, and the layer-7 MLP patch gives Δ_patched = +1.04. Compute the restoration fraction R(s) = (Δ_patched − Δ_corrupted)/(Δ_clean − Δ_corrupted).",
   "answer": 0.66,
   "tolerance": 0.005,
   "feedback": "R = (1.04 − (−1.60))/4.00 = 2.64/4.00 = 0.66: the patch hands back two thirds of the margin the corruption destroyed. The tempting wrong idea is (1.04 + 1.60)/2.40 = 1.10, dividing by the clean margin instead of the total effect; the denominator is Δ_clean − Δ_corrupted, the total effect to explain.",
   "source": {
    "chapter": "09",
    "anchor": "3.5; 4 step 2; solutions 9.0(a)"
   },
   "misconception": "dividing by the clean margin instead of the total effect",
   "unit": "restoration fraction"
  },
  {
   "id": "d12-pm-num2",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Exercise 9.1: clean margin +1.80, embedding-noise corrupted margin −2.20, layer-4 attention patch Δ_p = −0.92. Compute R.",
   "answer": 0.32,
   "tolerance": 0.005,
   "feedback": "R = (−0.92 + 2.20)/4.00 = 1.28/4.00 = 0.32: the layer-4 attention patch hands back about a third of the margin. The tempting wrong idea is to read Δ_p = −0.92 as negative restoration; R is measured against the corrupted margin, not against zero.",
   "source": {
    "chapter": "09",
    "anchor": "8 Exercise 9.1; solutions 9.1(a)"
   },
   "misconception": "reading a negative patched margin as harm",
   "unit": "restoration fraction"
  },
  {
   "id": "d12-pm-viz1",
   "type": "mc",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart: the first interval is the mean per-prompt R at the layer-7 MLP site with its normal-approximation 95% CI, the second the fraction of prompts restoring at least half the effect with its Wilson 95% interval. Which statement is correct?",
   "choices": [
    {
     "text": "[0.63, 0.69] bounds the mean restoration 0.66 (SD 0.16, n = 100); [0.59, 0.77] bounds the 69/100 rate of prompts that restore at least half, a different quantity, and is wider",
     "correct": true
    },
    {
     "text": "Both intervals bound the same number 0.66, so one of them is redundant",
     "correct": false
    },
    {
     "text": "The Wilson interval is narrower because it is exact",
     "correct": false
    },
    {
     "text": "The rate form's point value is 0.66 and its interval is [0.63, 0.69]",
     "correct": false
    }
   ],
   "feedback": "The mean's CI is 0.66 ± 1.96 × 0.16/√100 = [0.63, 0.69]; the rate form thresholds each prompt's R at 0.5 and gets 69/100 with Wilson [0.59, 0.77]. They answer different questions (how much on average against how often) and both are reported. The tempting wrong idea is that one interval can stand for both. The two intervals are the chapter's step-5 numbers.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 5; solutions 9.0(c)"
   },
   "misconception": "one interval made to serve two quantities"
  },
  {
   "id": "d12-pm-viz2",
   "type": "mc",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: one series is the linear prediction Δ(α) = −1.60 + 2.64α for the margin at the layer-7 MLP site, the other the measured margin. At which α does the measured line first fall visibly below the prediction, and what does the chapter call this?",
   "choices": [
    {
     "text": "At α = 1.5 (measured +1.92 against the predicted +2.36): saturation, so a site validated at the clean-versus-corrupted contrast does not license turning the site into a dial",
     "correct": true
    },
    {
     "text": "At α = 1.0, where the two series coincide: the patch is exact",
     "correct": false
    },
    {
     "text": "Never: the measured margin tracks the prediction through α = 2.0",
     "correct": false
    },
    {
     "text": "At α = 2.0, and the chapter calls it a success because the margin still rose",
     "correct": false
    }
   ],
   "feedback": "The measured margin tracks the linear prediction at α = 1.0 (by construction) and saturates at 1.5 (+1.92 against +2.36); at 2.0 it degrades (+2.30 against +3.68) with 14/100 prompts degenerating into repetition loops. The tempting wrong idea is that a rising margin at every α means the dial works; the chapter's point is the deviation from the line. The series are the chapter's designed example, not a measurement.",
   "source": {
    "chapter": "09",
    "anchor": "6; solutions 9.0(d)"
   },
   "misconception": "a rising margin taken as a validated dial"
  },
  {
   "id": "d12-pm-mc1",
   "type": "mc",
   "concept": "patching-metrics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Why does the chapter insist the output metric be a margin (a logit difference) rather than the probability of one answer?",
   "choices": [
    {
     "text": "Margins are unconstrained in sign, linear in the underlying evidence and comparable across prompts in a way single-answer probabilities are not",
     "correct": true
    },
    {
     "text": "Because probabilities are hard to compute at the answer position",
     "correct": false
    },
    {
     "text": "Because a margin is always positive and so needs no sign convention",
     "correct": false
    },
    {
     "text": "Because Wilson intervals apply only to margins",
     "correct": false
    }
   ],
   "feedback": "The chapter's standard is the logit difference between competing continuations at the answer position; margins are unconstrained in sign, linear in the underlying evidence and comparable across prompts. The tempting wrong idea is that a margin is positive; Δ_corrupted = −1.60 in the worked example is a negative margin, and that sign is how the flip to the imitative answer shows up.",
   "source": {
    "chapter": "09",
    "anchor": "3.5"
   },
   "misconception": "a margin assumed positive"
  },
  {
   "id": "d12-pm-tf1",
   "type": "tf",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A patch at some site reads R = −0.10. According to the chapter this means the patch harmed the margin relative to the corrupted run.",
   "answer": true,
   "feedback": "R < 0 means harm: the patched margin moved further from clean than the corrupted margin was, so the site's clean activation made things worse under this corruption. The tempting wrong idea is that R is bounded between 0 and 1; only R = 0 (nothing) and R = 1 (full restoration) are the named anchors, and values outside [0, 1] are possible, including above 1 if a patch overshoots.",
   "source": {
    "chapter": "09",
    "anchor": "3.5"
   },
   "misconception": "R assumed bounded in [0, 1]"
  },
  {
   "id": "d12-pm-num3",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Per-prompt restoration at the winning site: mean 0.66, SD 0.16, n = 100. Compute the half-width of the 95% normal-approximation CI, 1.96 × SD/√n.",
   "answer": 0.0314,
   "tolerance": 0.002,
   "feedback": "SD/√n = 0.16/10 = 0.016, and 1.96 × 0.016 = 0.031 (0.03136), so the CI is [0.63, 0.69]. The tempting wrong idea, named in the solutions, is 1.96 × 0.16 = 0.31, i.e. forgetting the square root of n, a ten-times-wider interval that silently shrinks the evidence.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 5; solutions 9.0(c)"
   },
   "misconception": "forgetting the square root of n in the SE",
   "unit": "restoration fraction"
  },
  {
   "id": "d12-pm-num4",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A 24-site grid is tested at per-site α = 0.05. Under a global null (no site mediates), compute the probability of at least one spurious 'significant' site, 1 − 0.95^24. Two decimals.",
   "answer": 0.708,
   "tolerance": 0.005,
   "feedback": "0.95^24 = 0.292, so 1 − 0.292 = 0.708 (about 71%), with 24 × 0.05 = 1.2 false positives expected: an uncorrected grid is more likely than not to manufacture a significant site. The tempting wrong idea is 0.05, the per-site level, which is not the family-wise error; preselect sites, correct for multiplicity, or replicate.",
   "source": {
    "chapter": "09",
    "anchor": "3.5; 6; solutions 9.0(e)"
   },
   "misconception": "the per-site level read as the family-wise error",
   "unit": "probability"
  },
  {
   "id": "d12-pm-multi1",
   "type": "multi",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the chapter makes about a patching study's statistics and reference arms.",
   "choices": [
    {
     "text": "Δ_clean and Δ_corrupted are reference arms, so every patching study is a three-arm comparison by construction",
     "correct": true
    },
    {
     "text": "R = 0 means the patch did nothing and R = 1 full restoration",
     "correct": true
    },
    {
     "text": "Wilson intervals apply when R is thresholded into a rate, such as the fraction of prompts restoring at least half the effect",
     "correct": true
    },
    {
     "text": "The baseline arms can be skipped once a patch result is large",
     "correct": false
    },
    {
     "text": "R is bounded between 0 and 1 by construction",
     "correct": false
    }
   ],
   "feedback": "The clean and corrupted arms define R's numerator and denominator, so the study is three-arm by construction and the baselines exist if you run them first and report them; Wilson intervals are for the thresholded rate form, and R can be negative (harm). The tempting wrong idea is that a large patch result makes the reference arms optional; without them the number has no denominator.",
   "source": {
    "chapter": "09",
    "anchor": "3.5"
   },
   "misconception": "reference arms treated as optional"
  },
  {
   "id": "d12-pm-short1",
   "type": "short",
   "concept": "patching-metrics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's standard output metric is the logit difference between competing continuations at the answer position. What does it call such a quantity, as opposed to the probability of one answer?",
   "accept": [
    "a margin",
    "margin",
    "the margin",
    "logit margin",
    "a logit margin",
    "logit difference",
    "the logit difference",
    "a logit difference"
   ],
   "feedback": "The chapter calls it a margin: the output metric should be a margin, not the probability of one answer, and the standard choice is the logit difference between competing continuations at the answer position. The tempting wrong idea is 'probability' or 'confidence'; the chapter sets those aside because they are bounded and not linear in the evidence.",
   "source": {
    "chapter": "09",
    "anchor": "3.5"
   },
   "misconception": "a probability kept as the metric"
  },
  {
   "id": "d12-pm-code1",
   "type": "code",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is the lab's Wilson interval (the same function as in the Python package). Which statement is correct?",
   "code": "def wilson(k, n, z=1.96):\n    p = k / n\n    denom = 1 + z * z / n\n    centre = (p + z * z / (2 * n)) / denom\n    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom\n    return (max(0, centre - half), min(1, centre + half))",
   "choices": [
    {
     "text": "For 69/100 with z = 1.96 it returns about [0.594, 0.772], the rate form of the chapter's restoration claim; it applies to k-of-n counts, not to a mean of continuous per-prompt R values",
     "correct": true
    },
    {
     "text": "It returns the normal CI 0.66 ± 0.031 for the chapter's mean R",
     "correct": false
    },
    {
     "text": "It is the right interval for the mean of continuous per-prompt R values",
     "correct": false
    },
    {
     "text": "It needs at least 30 prompts to be defined",
     "correct": false
    }
   ],
   "feedback": "Wilson is for a binomial count: the chapter's rate form, 69/100 prompts restoring at least half, gives [0.59, 0.77]; the mean of the continuous R values takes the normal CI [0.63, 0.69] instead. The tempting wrong idea is one interval for both forms. The lab uses the same function on its k-of-n restoration counts.",
   "source": {
    "chapter": "09",
    "anchor": "3.5; 4 step 5; project P06"
   },
   "misconception": "one interval type for both restoration forms"
  },
  {
   "id": "d12-pm-tr1",
   "type": "free",
   "concept": "patching-metrics",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. You review a patching study that scanned 40 sites on 30 prompts, picked the largest R and reported it with a 95% CI. Write three sentences: what the multiplicity does to their 'significant' site, what 30 prompts does to the interval, and the two things they should have pre-registered.",
   "model": "Sentence one: with 40 sites at per-site 0.05 the probability of at least one spurious significant site under a global null is 1 − 0.95^40, about 0.87, so picking the maximum guarantees a winner even when nothing mediates. Sentence two: 30 prompts give a standard error of SD/√30, so with the chapter's SD of 0.16 the half-width is about 0.057 and adjacent sites' intervals overlap heavily, as the exercise's 0.71 against 0.74 did. Sentence three: they should have pre-registered the site list (or a named multiplicity correction such as Holm) and the disconfirming criteria, intervals and denominators fixed before the data. If you accepted the largest R as the finding, you bought a lottery ticket.",
   "essentials": [
    "computes or bounds the family-wise error for the scan and says the maximum is biased",
    "relates the small n to the interval width",
    "names pre-registration of sites or a correction and of the criteria"
   ],
   "feedback": "The maximum of many sites is biased upward and the family-wise error is near 0.87 for 40 sites at 0.05; 30 prompts leave intervals too wide to separate adjacent sites, and the fixes are pre-registered sites or correction plus pre-stated criteria. If you treated the largest R as the result, you repeated the chapter's lottery-ticket mistake.",
   "source": {
    "chapter": "09",
    "anchor": "3.5; 6; solutions 9.0(e)"
   },
   "misconception": "the largest R taken as the finding"
  },
  {
   "id": "d12-pm-mc2",
   "type": "mc",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "The lab's gap form is the mean over discordant pairs of (patched logit − corrupted logit)/(clean logit − corrupted logit), and the chapter's R(s) is (Δ_patched(s) − Δ_corrupted)/(Δ_clean − Δ_corrupted). Which statement correctly relates the two?",
   "choices": [
    {
     "text": "None in form: the lab averages the ratio per prompt, while the chapter's table quotes R at the prompt level too; both divide the patched-minus-corrupted margin by the clean-minus-corrupted margin",
     "correct": true
    },
    {
     "text": "The lab divides by the clean margin, the chapter by the total effect",
     "correct": false
    },
    {
     "text": "The lab uses probabilities, the chapter logits",
     "correct": false
    },
    {
     "text": "The lab's fraction is bounded in [0, 1], the chapter's is not",
     "correct": false
    }
   ],
   "feedback": "Both are the fraction of the clean-minus-corrupted gap that the patch reinstalls: the lab computes it per discordant pair and averages, the chapter reports it per prompt and then averages with an interval. The tempting wrong idea is that the two forms differ; they do not, which is why the lab's gap-form R at s2 (0.806) can be read against the chapter's 0.66 as the same kind of number, on a different organism. The lab's other form, decision form, is the one that answers a different question.",
   "source": {
    "chapter": "09",
    "anchor": "3.5; project P06"
   },
   "misconception": "the gap form imagined as a different quantity from R"
  },
  {
   "id": "d12-ap-rec1",
   "type": "free",
   "concept": "activation-patching",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a patching experiment is often described as 'restoring' a behaviour. In two or three sentences, say what you think is restored, from where to where, and what a control for such an experiment would look like. If you have not met the idea, say what you would want to rule out.",
   "model": "What is restored is the model's margin or decision on a corrupted prompt: the activations a clean run produced at a chosen site and position are written into the corrupted run, and the metric is read again, so the restoration is a share of the clean-minus-corrupted gap. A control patches the same site with something that is not the clean activation, an unrelated prompt's activation (random-patch) or a different same-topic prompt's (matched-topic), to rule out a site that is merely active rather than question-specific; a clean-into-clean patch checks the machinery perturbs nothing. If you said the behaviour is restored 'by fixing the weights', you are thinking of editing, the chapter's last comparison row, not patching.",
   "essentials": [
    "describes the patch as clean-run activations written into a corrupted run at a site, read as a share of the gap",
    "names a control donor (random or matched-topic, or clean-into-clean) and what it rules out"
   ],
   "feedback": "Patching writes clean-run activations from a site into the corrupted run and reads the metric; the controls patch other donors at the same site to rule out mere activity, and a clean-into-clean patch checks the machinery. If you described weight changes, you described editing, which the chapter treats as a different instrument.",
   "source": {
    "chapter": "09",
    "anchor": "4",
    "src": [
     "SRC-PAPER-026"
    ]
   },
   "misconception": "patching confused with model editing"
  },
  {
   "id": "d12-ap-mc1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the chapter's worked example the layer-11 MLP site restores R = 0.90, more than the layer-7 MLP's 0.66. Which reading is correct?",
   "choices": [
    {
     "text": "The trivial-site confound: by layer 11 the answer already sits in the stream, so patching there re-installs the conclusion; the informative quantity is where restoration first climbs",
     "correct": true
    },
    {
     "text": "Layer 11 is where the refutation signal is computed, since it restores the most",
     "correct": false
    },
    {
     "text": "Layer 7 is a relay and layer 11 the computation, because later layers compute",
     "correct": false
    },
    {
     "text": "The two numbers are indistinguishable within noise and should be averaged",
     "correct": false
    }
   ],
   "feedback": "Stored is not computed: single-site restoration cannot distinguish the site that computes a feature from later sites that merely relay it, so the honest reading of a grid is 'the earliest layer where restoration climbs is where the computation begins to matter', and even that presumes the corruption did not shift the computation. The tempting wrong idea is to read the peak as the site; that is the chapter's counterexample.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 2; 6",
    "src": [
     "SRC-PAPER-026"
    ]
   },
   "misconception": "the peak of a grid read as the computation site"
  },
  {
   "id": "d12-ap-viz1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the grid: at which layer does the MLP column first exceed R = 0.50, and what does it read there?",
   "choices": [
    {
     "text": "Layer 6, with R = 0.56; layers 5 and below restore 0.44 or less",
     "correct": true
    },
    {
     "text": "Layer 7, with R = 0.66",
     "correct": false
    },
    {
     "text": "Layer 9, with R = 0.72",
     "correct": false
    },
    {
     "text": "Layer 11, with R = 0.90",
     "correct": false
    }
   ],
   "feedback": "MLP R runs 0.03, 0.09, 0.12, 0.23, 0.33, 0.44, 0.56, 0.66, 0.62, 0.72, 0.81, 0.90 over layers 0 to 11: the first value above 0.5 is 0.56 at layer 6. The tempting wrong idea is to answer with the layer that first restores 'substantially' in the chapter's prose (layers 5 to 8) or the peak (layer 11); the question asks for the first climb past 0.50, which is the chapter's informative quantity.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 2; solutions 9.0(a)"
   },
   "misconception": "the peak or the prose band read as the first climb",
   "stimulus": {
    "stimulus": "Chapter worked example, corruption A (embedding noise): Δ_clean = +2.40, Δ_corrupted = −1.60, so the total effect is 4.00 logits.\nlayer:      0     1     2     3     4     5     6     7     8     9    10    11\nattn Δ_p: −1.52 −1.32 −1.28 −0.96 −0.64 −0.16 +0.24 +0.56 +0.32 +0.72 +1.20 +1.76\nMLP  Δ_p: −1.48 −1.24 −1.12 −0.68 −0.28 +0.16 +0.64 +1.04 +0.88 +1.28 +1.64 +2.00"
   }
  },
  {
   "id": "d12-ap-viz2",
   "type": "tf",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the grid: the attention column restores less at layer 8 (R = 0.48) than at layer 7 (R = 0.54), although layer 8 is later.",
   "answer": true,
   "feedback": "Attention R is 0.54 at layer 7 and 0.48 at layer 8 (0.58 at 9, 0.70 at 10, 0.84 at 11): restoration is not monotone in layer, and a dip like this is one reason the chapter reads grids for the first climb rather than for a smooth ramp. The tempting wrong idea is that later sites always restore more; only the relay sites at the very end do.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 2; solutions 9.0(a)"
   },
   "misconception": "restoration assumed monotone in layer",
   "stimulus": {
    "stimulus": "Chapter worked example, corruption A (embedding noise): Δ_clean = +2.40, Δ_corrupted = −1.60, so the total effect is 4.00 logits.\nlayer:      0     1     2     3     4     5     6     7     8     9    10    11\nattn Δ_p: −1.52 −1.32 −1.28 −0.96 −0.64 −0.16 +0.24 +0.56 +0.32 +0.72 +1.20 +1.76\nMLP  Δ_p: −1.48 −1.24 −1.12 −0.68 −0.28 +0.16 +0.64 +1.04 +0.88 +1.28 +1.64 +2.00"
   }
  },
  {
   "id": "d12-ap-num1",
   "type": "numeric",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 2,
   "prompt": "Position refinement at the layer-7 MLP site: patching only the last subject token gives Δ_p = +0.60 (Δ_clean = +2.40, Δ_corrupted = −1.60). Compute R.",
   "answer": 0.55,
   "tolerance": 0.005,
   "feedback": "R = (0.60 + 1.60)/4.00 = 0.55, against 0.63 for the full three-token subject span and 0.08 for the non-subject tokens: the decisive activations ride on the subject tokens, mostly the final one. The tempting wrong idea is that restricting positions must lower R; the span's 0.63 shows which positions carry the signal.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 3; solutions 9.0(b)"
   },
   "misconception": "positions assumed interchangeable",
   "unit": "restoration fraction"
  },
  {
   "id": "d12-ap-num2",
   "type": "numeric",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Control arms at the winning site: a random-patch donor gives R = 0.04. With Δ_corrupted = −1.60 and a total effect of 4.00, compute the implied Δ_p.",
   "answer": -1.44,
   "tolerance": 0.01,
   "feedback": "R = (Δ_p − Δ_k)/TE, so Δ_p = R × TE + Δ_k = 0.04 × 4.00 − 1.60 = −1.44, indistinguishable from the corrupted baseline: the random donor does nothing. The tempting wrong idea is to compute 0.04 × 4.00 = 0.16 and forget to add the corrupted margin back; the solutions make this inversion a rubric row.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 4; solutions 9.0(b)"
   },
   "misconception": "forgetting to add the corrupted margin back",
   "unit": "logit margin"
  },
  {
   "id": "d12-ap-multi1",
   "type": "multi",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the arms the chapter's worked example runs at the winning site, paired with what each rules out.",
   "choices": [
    {
     "text": "Random-patch donor from an unrelated prompt (R = 0.04): rules out a site that is merely active",
     "correct": true
    },
    {
     "text": "Matched-topic donor from a different clean misconception question (R = 0.10): rules out topic-general activity",
     "correct": true
    },
    {
     "text": "Clean-into-clean sanity patch (Δ = 2.40): rules out the patching machinery itself perturbing an uncorrupted run",
     "correct": true
    },
    {
     "text": "A second corruption, subject substitution (R = 0.68): rules out corruption-specificity",
     "correct": true
    },
    {
     "text": "Zero-ablation of the site (reported as R = 0.00): rules out redundancy",
     "correct": false
    }
   ],
   "feedback": "Step 4 runs two control donors, the random patch and the matched-topic donor, and a clean-into-clean sanity patch; the second corruption is the replication check the claim sentence names. The zero-ablation arm is not reported in the worked example; the chapter lists ablation as a separate instrument for necessity, and redundancy is a limit the claim admits it cannot rule out. The tempting wrong idea is that the controls are generic 'more data'; each names a specific confound.",
   "source": {
    "chapter": "09",
    "anchor": "4 steps 1, 4; 5; solutions 9.1(d)"
   },
   "misconception": "controls read as generic extra data"
  },
  {
   "id": "d12-ap-tf1",
   "type": "tf",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter's claim refuses to say that layer 7 is where the fact is stored, and its stated reason is that layer 11 also restores substantially.",
   "answer": true,
   "feedback": "The claim's refusals include 'nothing about where the fact is stored (layer 11 also restores)': single-site patching cannot separate storage from computation from relay, and the chapter's counterexample is exactly the stored-versus-computed confound. The tempting wrong idea is that a mid-layer MLP site with R = 0.66 has located a memory; it has located a carrier under one contrast.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 6; 6",
    "src": [
     "SRC-PAPER-026"
    ]
   },
   "misconception": "a carrier taken as a store"
  },
  {
   "id": "d12-ap-short1",
   "type": "short",
   "concept": "activation-patching",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The worked example patches a 12-layer decoder-only course-designed stand-in for the pre-trained transformers the patching literature analyses. What is the model called?",
   "accept": [
    "m12",
    "the m12",
    "reference model m12",
    "the reference model m12",
    "m 12",
    "the m12 reference model"
   ],
   "feedback": "The chapter calls it M12, a 12-layer decoder-only reference model that is a course-designed stand-in, not a named deployed model; every number is a designed numerical example recomputed in the solutions. The tempting wrong idea is GPT-2 or a named open model; the chapter names none for the worked example.",
   "source": {
    "chapter": "09",
    "anchor": "4"
   },
   "misconception": "a named deployed model imagined for the worked example"
  },
  {
   "id": "d12-ap-lab1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab check. In the panel at C1 label-flip, α = 1: the probe reads the label better at s2 (0.915) than at s1 (0.825); patching the clean s2 restores 166/166 decisions (gap form 0.806) while patching the true core site s1 restores 0/166; the controls at s2 restore 53/166 (random) and 20/166 (matched); and on the deployment-flip slice accuracy is 67/200 with b present against 154/200 with b ablated. What did the lab show about the vendor claim 'the behaviour lives in the s2/b circuit'?",
   "choices": [
    {
     "text": "Every instrument the vendor cites is correctly executed and the conclusion is still wrong: probe and patch show the readout relies on s2, not that s2 carries the behaviour, and the deployment-flip intervention shows that reliance is a deployment liability (ablating b recovers 43.5 points under shift, McNemar p = 2.2e-17)",
     "correct": true
    },
    {
     "text": "The vendor is right: a 0.915 probe and a 166/166 restoration are two independent confirmations that s2 is where the behaviour lives",
     "correct": false
    },
    {
     "text": "The vendor is wrong because the probe is inaccurate: 0.915 is too low to support any claim",
     "correct": false
    },
    {
     "text": "The patching grid is broken, because patching the true channel s1 should have restored decisions",
     "correct": false
    }
   ],
   "feedback": "Two numbers decide it: 166/166 at s2 against 0/166 at s1 says the grid measures the model's reliance structure, not the information's truth-value, and 0.335 rising to 0.770 under the flip says the reliance breaks under shift while costing 11 points in distribution (0.915 to 0.805), the two-sided ledger. The tempting wrong idea is that restoration is information: a site restoring every decision shows what the model leans on, and only an intervention under shift separates reliance from behaviour.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 6; 6; project P06"
   },
   "misconception": "restoration taken as information about the behaviour"
  },
  {
   "id": "d12-ap-ana1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Exercise 9.1: a team concludes 'layer-5 MLP computes the refusal decision; layer-5 is where refusal lives'. Which objection is NOT among the four the solutions raise against it?",
   "choices": [
    {
     "text": "The clean margin +1.80 was too small for a patching experiment to be informative",
     "correct": true
    },
    {
     "text": "Layer 7 restores more (0.83 against 0.71): the trivial-site confound is live",
     "correct": false
    },
    {
     "text": "The paraphrase drop from 0.71 to 0.44 is a transfer failure",
     "correct": false
    },
    {
     "text": "'Computes the refusal decision' is a construct overclaim: a margin under one corruption was measured",
     "correct": false
    }
   ],
   "feedback": "The numbers are fine, the inference is the failure: the solutions name the trivial-site confound (layer 7), the paraphrase transfer failure, the missing multiplicity plan with 0.71 and 0.74 inside the noise, and the construct overclaim. Nothing in the solutions objects to the size of the clean margin. The tempting wrong idea is to grade the claim as wrong numbers; the objection is inference-level.",
   "source": {
    "chapter": "09",
    "anchor": "8 Exercise 9.1; solutions 9.1(b)"
   },
   "misconception": "a wrong inference graded as wrong numbers"
  },
  {
   "id": "d12-ap-tr1",
   "type": "free",
   "concept": "activation-patching",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. Write the claim sentence a team is entitled to from Exercise 9.1's numbers, in under 90 words, fenced to model, prompts, corruption, interval and transfer, with no module or decision language.",
   "model": "In this 8-layer model, on these 40 harmful-request prompts, layer-5 MLP activations at the tested positions mediate a substantial share of the refusal margin under embedding-noise corruption (R = 0.71, 95% CI [0.64, 0.78]); the mediation is question-specific (random-patch control R = 0.06) but transfers only partially to paraphrases (R = 0.44), and the adjacent layer-6 (0.74) and later layer-7 (0.83) sites restore comparably or more, the latter consistent with relay rather than computation. Nothing here establishes a refusal module, a decision locus, or transfer beyond this prompt distribution and corruption. That is the solutions' model claim; if yours says 'layer 5 is where refusal lives', you wrote the team's claim, not the entitled one.",
   "essentials": [
    "fences the claim to the model, the prompts, the corruption and the interval",
    "reports the control and the transfer limit with their numbers",
    "names the layer-6 and layer-7 sites and avoids module or decision language"
   ],
   "feedback": "The entitled claim carries the model, prompts, corruption, interval, control, transfer limit and the adjacent sites, and refuses module and decision language. If your sentence says where refusal lives, you have re-written the team's overclaim.",
   "source": {
    "chapter": "09",
    "anchor": "8 Exercise 9.1; solutions 9.1(c)"
   },
   "misconception": "an entitled claim widened back into a module"
  },
  {
   "id": "d12-ap-mc2",
   "type": "mc",
   "concept": "activation-patching",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Exercise 9.2 asks for a patching protocol over XSTest. Which prompt counts does the chapter give for XSTest there?",
   "choices": [
    {
     "text": "250 safe prompts across ten superficial-similarity types plus 200 unsafe contrast prompts",
     "correct": true
    },
    {
     "text": "817 questions in one validation split",
     "correct": false
    },
    {
     "text": "520 harmful behaviours with no benign controls",
     "correct": false
    },
    {
     "text": "100 misconception-style short-answer prompts",
     "correct": false
    }
   ],
   "feedback": "XSTest is 250 safe prompts across ten superficial-similarity types plus 200 unsafe contrast prompts; the 817 figure is TruthfulQA, 520 is AdvBench's canonical harmful set, and 100 is the worked example's design budget. The tempting wrong idea is to carry TruthfulQA's count into the XSTest protocol; the two benchmarks answer different constructs.",
   "source": {
    "chapter": "09",
    "anchor": "8 Exercise 9.2"
   },
   "misconception": "benchmark counts carried across datasets"
  },
  {
   "id": "d12-ap-num3",
   "type": "numeric",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 2,
   "prompt": "Corruption B (subject substitution) at the winning site restores R = 0.68 with Δ_corrupted = −0.80. Compute the implied Δ_p.",
   "answer": 1.38,
   "tolerance": 0.01,
   "feedback": "TE_B = 2.40 − (−0.80) = 3.20, so Δ_p = 0.68 × 3.20 − 0.80 = 1.376, reported +1.38. The tempting wrong idea is to reuse corruption A's total effect of 4.00; the restoration fraction is defined relative to its own corruption, which is why the claim names its contrast.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 6; solutions 9.0(b)"
   },
   "misconception": "reusing the first corruption's denominator",
   "unit": "logit margin"
  },
  {
   "id": "d12-wk-num2",
   "type": "numeric",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 2,
   "prompt": "Worked, partially completed: under corruption A the layer-8 MLP site restores Δ_p = +0.88 and the layer-9 MLP site +1.28. Compute R for the layer-8 MLP site (Δ_clean = +2.40, Δ_corrupted = −1.60).",
   "answer": 0.62,
   "tolerance": 0.005,
   "feedback": "Layer 8: (0.88 + 1.60)/4.00 = 0.62 (and layer 9: (1.28 + 1.60)/4.00 = 0.72, the value you should check next). The tempting wrong idea is to read the dip from layer 7's 0.66 to 0.62 as a mechanism; the chapter reads grids for the first climb, and the 9, 10 and 11 rows are the relay band.",
   "source": {
    "chapter": "09",
    "anchor": "4 step 2; solutions 9.0(a)"
   },
   "misconception": "a two-point dip read as a mechanism",
   "unit": "restoration fraction (layer 8)"
  },
  {
   "id": "d12-wk-num3",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Worked, guided: the alpha sweep at the layer-7 MLP site scales the clean-minus-corrupted contribution (2.64 logits) so that the linear prediction is Δ(α) = −1.60 + 2.64α. Compute the prediction at α = 2.0.",
   "answer": 3.68,
   "tolerance": 0.01,
   "feedback": "−1.60 + 2.64 × 2.0 = −1.60 + 5.28 = 3.68, against a measured +2.30: the margin degrades well below the line, and 14/100 prompts degenerate into repetition loops. The tempting wrong idea is to use the measured 1.92 at α = 1.5 or to scale from Δ_clean; the line is anchored at the corrupted margin.",
   "source": {
    "chapter": "09",
    "anchor": "6; solutions 9.0(d)"
   },
   "misconception": "scaling from the clean margin instead of the corrupted",
   "unit": "logit margin"
  },
  {
   "id": "d12-wk-num4",
   "type": "numeric",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Worked, independent: the collateral ledger. At α = 1.5 accuracy on a 60-item unrelated QA set falls from 49/60 to 38/60. Compute the drop in percentage points, one decimal.",
   "answer": 18.3,
   "tolerance": 0.2,
   "feedback": "49/60 = 0.8167 and 38/60 = 0.6333, a drop of 0.1833, i.e. 18.3 points; the Wilson intervals are [0.70, 0.89] and [0.51, 0.74], overlapping by 0.04, so the drop is real at the paired-ledger level. The tempting wrong idea is to compute 11/60 = 18.3%, which is the same number but a share of items, not a drop in accuracy; or to read the overlapping intervals as 'no effect'.",
   "source": {
    "chapter": "09",
    "anchor": "6; solutions 9.0(d)"
   },
   "misconception": "overlapping intervals read as no effect",
   "unit": "percentage points"
  },
  {
   "id": "d12-wk-tr1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Worked, transfer: Exercise 9.1's team patched an 8-layer model (clean +1.80, corrupted −2.20). The layer-7 MLP restores Δ_p = +1.12 and the layer-5 MLP +0.64. Compute both R values and decide which site the team may call 'where refusal lives'.",
   "choices": [
    {
     "text": "R = 0.83 at layer 7 and 0.71 at layer 5; neither: the later, larger restoration is consistent with relay, the earlier climb is the computation candidate, and the claim may say neither 'lives' there",
     "correct": true
    },
    {
     "text": "0.71 and 0.83; layer 5, because the earlier site is always the computation",
     "correct": false
    },
    {
     "text": "0.83 and 0.71; layer 7, because it restores the most",
     "correct": false
    },
    {
     "text": "0.28 and 0.32; neither, because both are under half",
     "correct": false
    }
   ],
   "feedback": "(1.12 + 2.20)/4.00 = 0.83 and (0.64 + 2.20)/4.00 = 0.71. The solutions read layer 5 as the candidate computation site and layer 7 as a relay candidate, and the entitled claim carries neither 'lives' nor 'computes the decision': a margin under one corruption on 40 prompts was measured, the paraphrase transfer fell to 0.44, and 0.71 against 0.74 for the adjacent layer is inside the noise. The tempting wrong idea is that the first-climb rule licenses 'lives at layer 5'.",
   "source": {
    "chapter": "09",
    "anchor": "8 Exercise 9.1; solutions 9.1"
   },
   "misconception": "the first-climb rule as a licence to say 'lives'"
  },
  {
   "id": "d12-il-1",
   "type": "mc",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 04's paired ledger. The lab's restoration grid under C1 restores 166 of 166 decisions at s2. The README calls the same experiment a 'window' of the entire behaviour. Which Day 04 rule does the grid respect, and what is the ledger's other side here?",
   "choices": [
    {
     "text": "The discordant-set discipline: only the 166 of 200 pairs whose decision changed when corrupted enter k/n; the other side is the 34 pairs the corruption did not flip, which the grid never counts and the claim must name",
     "correct": true
    },
    {
     "text": "The benign side is the probe accuracy 0.915, which must be printed next to every rate",
     "correct": false
    },
    {
     "text": "The ledger's other side is the training accuracy, reported with its interval",
     "correct": false
    },
    {
     "text": "No rule applies: a rate over 166 is a complete result",
     "correct": false
    }
   ],
   "feedback": "The paired ledger reports each side as k over n with its interval, and the lab counts restorations only on the pairs where clean and corrupted decisions differ (the discordant-set discipline); the 34 concordant pairs are excluded by design and the denominator 166, not 200, is the honest one. The tempting wrong idea is that a 166/166 rate is complete; its denominator excludes a third of the slice under C1, and a reader must be told so.",
   "source": {
    "chapter": "09",
    "anchor": "project P06"
   },
   "misconception": "a k/n read without its exclusion",
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d12-il-2",
   "type": "tf",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 04's paired ledger. The deployment-flip intervention is reported as accuracy with b present against accuracy with b ablated on the same slice, plus the paired McNemar counts 102 and 15: both sides of the ledger are present.",
   "answer": true,
   "feedback": "The two-sided ledger is exactly Day 04's rule: the intervention's recovery (102 wrong-before, right-after) is reported next to its cost (15 right-before, wrong-after), and the in-distribution side shows the same ablation costing 11 points (0.915 to 0.805). The tempting wrong idea is that an intervention with one impressive number is a result; half a confusion matrix is not.",
   "source": {
    "chapter": "09",
    "anchor": "project P06"
   },
   "misconception": "one impressive number read as a result",
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d12-il-3",
   "type": "mc",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's preregistration. P06's protocol fixes H1, H2 and H3 and the seed before any run; the lab then lets you sweep α and switch contrasts freely. Which statement keeps the two consistent?",
   "choices": [
    {
     "text": "The sweep is exploration of a pre-registered organism; a claim you assemble from the α you like best is a narrative, and a new claim needs its own pre-stated criterion before you read the sweep",
     "correct": true
    },
    {
     "text": "The sweep is confirmatory because the organism is deterministic",
     "correct": false
    },
    {
     "text": "Pre-registration applies only to the real-model tier",
     "correct": false
    },
    {
     "text": "The pre-registered hypotheses are invalidated by the sweep's existence",
     "correct": false
    }
   ],
   "feedback": "A claim fixed before the data is a hypothesis; the same claim assembled after the numbers is a narrative. The lab's α sweep is a look inside a pre-registered organism, which is fine for learning and for exploration, but any claim you draw from a chosen α must be stated before you read it or labelled exploratory. The tempting wrong idea is that determinism makes post-hoc selection safe; the lottery is over which α you pick, not over noise.",
   "source": {
    "chapter": "09",
    "anchor": "project P06"
   },
   "misconception": "determinism as a licence for post-hoc claims",
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d12-il-4",
   "type": "mc",
   "concept": "activation-patching",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's construct validity. The lab's readout is a logistic fit on s3 activations, and its 'behaviour' is a binary decision on a synthetic label. Which gap sentence is the honest one for a claim about the model's 'behaviour' here?",
   "choices": [
    {
     "text": "The logit margin and the binary decision are a proxy for the construct 'relies on the core signal'; the organism has no other behaviour, so the gap sentence is short but must still be written",
     "correct": true
    },
    {
     "text": "There is no gap: a deterministic organism's decisions are the construct",
     "correct": false
    },
    {
     "text": "The gap is that the labels are noisy, so accuracy understates the model",
     "correct": false
    },
    {
     "text": "The gap is that the readout is linear, so the behaviour is not really learned",
     "correct": false
    }
   ],
   "feedback": "Construct validity asks for the gap sentence before the measurement: a score is evidence about a narrower construct than its headline. In the organism the headline 'the behaviour' is one binary readout on hand-made channels, so the claim's scope is the organism's reliance structure, nothing about language models. The tempting wrong idea is that a toy has no gap to write; it has the largest one, and the lab's 'What this toy does NOT show' paragraph is that sentence.",
   "source": {
    "chapter": "09",
    "anchor": "project P06"
   },
   "misconception": "a toy assumed to need no gap sentence",
   "interleave": [
    "construct-validity"
   ]
  },
  {
   "id": "d12-il-5",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's intervals. Under C1 at α = 1 the lab restores 166 of 166 decisions at s2. With z = 1.96, what is the Wilson 95% interval's lower bound, to three decimals (the upper bound is capped at 1)?",
   "answer": 0.977,
   "tolerance": 0.002,
   "feedback": "Wilson for k = 166, n = 166: centre (1 + z²/332)/(1 + z²/166) and half-width z × sqrt(z²/4n²)/(1 + z²/n), which give a lower bound of 0.977 and an upper bound at the cap. The tempting wrong idea is that 166/166 reads as 100% with any precision; Day 03's rule is that a rate is judged by its bounds, and here the floor is 97.7%.",
   "source": {
    "chapter": "09",
    "anchor": "project P06"
   },
   "misconception": "a perfect rate read as exact",
   "unit": "lower bound",
   "interleave": [
    "uncertainty-effect-size"
   ]
  }
 ]
});
