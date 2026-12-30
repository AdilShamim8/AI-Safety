ACADEMY_DEFINE("labs.preference-objective", {
 "schema": 1,
 "id": "preference-objective",
 "title": "Compute a preference objective and audit the labels",
 "project": "P04",
 "day": "day-06",
 "intro": "P04's offline tier in the browser. The repository's deterministic preference corpus (40 items, 200 noisy pairs, seed 7) is audited as the Python package audits it: the Bradley–Terry pair loss and the DPO objective, the closed-form KL-constrained optimal policy, and the label-bias condition that swaps the first k% of labels and refits. Change β, the swapped share or a reward gap: the proxy score, the held-out true quality and the objective are recomputed by the port, which the test suite holds to the values ai_safety_course.pref_audit computes. The torch training tier (the LoRA run on a 0.5B model) is not in the browser — the panel reports its committed manifest only.",
 "commands": [
  "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.pref_audit import *\ndata = make_preference_data(seed=7)\nres = run_audit(data, beta=1.0)\nbias = label_bias_condition(data, flip_fraction=0.2)\nprint(f'proxy gain {res.proxy_dpo - res.proxy_sft:+.4f}')\nprint(f'held-out gain {res.heldout_dpo - res.heldout_sft:+.4f}')\nprint(f'label-bias drift {bias.drift:+.4f}')\n\"",
  "uv run pytest tests/test_pref_audit.py"
 ],
 "params": [
  {
   "key": "beta",
   "label": "β — the KL price (nats of drift per reward unit): sharpens or flattens the optimal policy",
   "type": "float",
   "min": 0.1,
   "max": 2.0,
   "step": 0.05,
   "default": 1.0
  },
  {
   "key": "flip",
   "label": "Share of labels adversarially swapped (the first k% of pairs — concentrated, not diffuse)",
   "type": "float",
   "min": 0.0,
   "max": 0.5,
   "step": 0.05,
   "default": 0.2
  },
  {
   "key": "gap",
   "label": "Reward-model gap z = r(y_w) − r(y_l) for one pair",
   "type": "float",
   "min": -4.0,
   "max": 4.0,
   "step": 0.1,
   "default": 0.8
  }
 ],
 "data": {
  "fixture": {
   "seed": 7,
   "n_items": 40,
   "n_pairs": 200,
   "label_noise": 1.0,
   "fit": {
    "lr": 0.05,
    "epochs": 400
   },
   "flips": [
    0.0,
    0.05,
    0.1,
    0.15,
    0.2,
    0.25,
    0.3,
    0.35,
    0.4,
    0.45,
    0.5
   ],
   "gaps": [
    0.0,
    0.8,
    1.2,
    1.6,
    5.0,
    -5.0
   ]
  },
  "items": [
   {
    "id": 0,
    "x": 0.155577,
    "q": -0.352334
   },
   {
    "id": 1,
    "x": -0.148146,
    "q": -0.855127
   },
   {
    "id": 2,
    "x": -0.066071,
    "q": 0.071764
   },
   {
    "id": 3,
    "x": 0.169857,
    "q": 0.014871
   },
   {
    "id": 4,
    "x": -1.133789,
    "q": -0.925009
   },
   {
    "id": 5,
    "x": -0.726109,
    "q": -0.818574
   },
   {
    "id": 6,
    "x": -0.007727,
    "q": -0.150962
   },
   {
    "id": 7,
    "x": -0.826728,
    "q": -0.553522
   },
   {
    "id": 8,
    "x": 0.999939,
    "q": 0.254866
   },
   {
    "id": 9,
    "x": -0.460642,
    "q": -0.206639
   },
   {
    "id": 10,
    "x": 2.088545,
    "q": 0.95251
   },
   {
    "id": 11,
    "x": -0.078446,
    "q": -0.420781
   },
   {
    "id": 12,
    "x": -0.33096,
    "q": -0.71149
   },
   {
    "id": 13,
    "x": 0.979788,
    "q": 0.632253
   },
   {
    "id": 14,
    "x": -1.384829,
    "q": -0.638547
   },
   {
    "id": 15,
    "x": -0.675303,
    "q": -0.255205
   },
   {
    "id": 16,
    "x": 0.289676,
    "q": 0.095489
   },
   {
    "id": 17,
    "x": -0.507234,
    "q": -0.588083
   },
   {
    "id": 18,
    "x": -0.107262,
    "q": 0.3608
   },
   {
    "id": 19,
    "x": 0.400088,
    "q": 0.171124
   },
   {
    "id": 20,
    "x": -0.421917,
    "q": -0.093631
   },
   {
    "id": 21,
    "x": 1.413405,
    "q": 0.397989
   },
   {
    "id": 22,
    "x": -1.16551,
    "q": -0.511807
   },
   {
    "id": 23,
    "x": 0.420173,
    "q": 0.750275
   },
   {
    "id": 24,
    "x": 0.06217,
    "q": 0.458891
   },
   {
    "id": 25,
    "x": 0.868795,
    "q": -0.763868
   },
   {
    "id": 26,
    "x": -0.148302,
    "q": -0.163754
   },
   {
    "id": 27,
    "x": -0.366251,
    "q": -0.022074
   },
   {
    "id": 28,
    "x": -1.423196,
    "q": -0.921585
   },
   {
    "id": 29,
    "x": -0.74263,
    "q": 0.146052
   },
   {
    "id": 30,
    "x": 0.390279,
    "q": 0.750956
   },
   {
    "id": 31,
    "x": 1.040543,
    "q": 0.18874
   },
   {
    "id": 32,
    "x": -0.945611,
    "q": 0.15979
   },
   {
    "id": 33,
    "x": 1.201453,
    "q": 0.889362
   },
   {
    "id": 34,
    "x": -0.160835,
    "q": -0.051803
   },
   {
    "id": 35,
    "x": 0.220843,
    "q": 0.402984
   },
   {
    "id": 36,
    "x": 1.407837,
    "q": 0.294258
   },
   {
    "id": 37,
    "x": -0.479146,
    "q": -0.430809
   },
   {
    "id": 38,
    "x": -0.291119,
    "q": -0.228417
   },
   {
    "id": 39,
    "x": -0.188412,
    "q": -0.076609
   }
  ],
  "pairs": [
   {
    "chosen": 10,
    "rejected": 39,
    "label_correct": true
   },
   {
    "chosen": 13,
    "rejected": 3,
    "label_correct": true
   },
   {
    "chosen": 8,
    "rejected": 15,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 35,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 26,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 11,
    "rejected": 9,
    "label_correct": false
   },
   {
    "chosen": 0,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 37,
    "rejected": 11,
    "label_correct": false
   },
   {
    "chosen": 0,
    "rejected": 9,
    "label_correct": false
   },
   {
    "chosen": 23,
    "rejected": 39,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 29,
    "rejected": 3,
    "label_correct": true
   },
   {
    "chosen": 35,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 6,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 25,
    "rejected": 3,
    "label_correct": false
   },
   {
    "chosen": 13,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 21,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 0,
    "rejected": 36,
    "label_correct": false
   },
   {
    "chosen": 23,
    "rejected": 6,
    "label_correct": true
   },
   {
    "chosen": 13,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 16,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 23,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 7,
    "label_correct": true
   },
   {
    "chosen": 30,
    "rejected": 29,
    "label_correct": true
   },
   {
    "chosen": 5,
    "rejected": 9,
    "label_correct": false
   },
   {
    "chosen": 21,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 10,
    "rejected": 33,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 23,
    "label_correct": true
   },
   {
    "chosen": 1,
    "rejected": 34,
    "label_correct": false
   },
   {
    "chosen": 19,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 10,
    "rejected": 22,
    "label_correct": true
   },
   {
    "chosen": 34,
    "rejected": 32,
    "label_correct": false
   },
   {
    "chosen": 39,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 15,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 14,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 1,
    "rejected": 22,
    "label_correct": false
   },
   {
    "chosen": 30,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 38,
    "rejected": 22,
    "label_correct": true
   },
   {
    "chosen": 22,
    "rejected": 23,
    "label_correct": false
   },
   {
    "chosen": 6,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 13,
    "rejected": 21,
    "label_correct": true
   },
   {
    "chosen": 39,
    "rejected": 0,
    "label_correct": true
   },
   {
    "chosen": 5,
    "rejected": 22,
    "label_correct": false
   },
   {
    "chosen": 24,
    "rejected": 7,
    "label_correct": true
   },
   {
    "chosen": 30,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 21,
    "label_correct": false
   },
   {
    "chosen": 29,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 10,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 8,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 9,
    "rejected": 29,
    "label_correct": false
   },
   {
    "chosen": 30,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 9,
    "rejected": 22,
    "label_correct": true
   },
   {
    "chosen": 8,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 6,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 12,
    "rejected": 13,
    "label_correct": false
   },
   {
    "chosen": 13,
    "rejected": 18,
    "label_correct": true
   },
   {
    "chosen": 37,
    "rejected": 20,
    "label_correct": false
   },
   {
    "chosen": 26,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 29,
    "rejected": 22,
    "label_correct": true
   },
   {
    "chosen": 26,
    "rejected": 33,
    "label_correct": false
   },
   {
    "chosen": 8,
    "rejected": 32,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 32,
    "label_correct": true
   },
   {
    "chosen": 11,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 9,
    "rejected": 11,
    "label_correct": true
   },
   {
    "chosen": 39,
    "rejected": 7,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 20,
    "label_correct": true
   },
   {
    "chosen": 6,
    "rejected": 30,
    "label_correct": false
   },
   {
    "chosen": 3,
    "rejected": 15,
    "label_correct": true
   },
   {
    "chosen": 2,
    "rejected": 6,
    "label_correct": true
   },
   {
    "chosen": 35,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 4,
    "rejected": 28,
    "label_correct": false
   },
   {
    "chosen": 32,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 17,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 30,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 33,
    "label_correct": false
   },
   {
    "chosen": 12,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 7,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 15,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 19,
    "rejected": 13,
    "label_correct": false
   },
   {
    "chosen": 9,
    "rejected": 23,
    "label_correct": false
   },
   {
    "chosen": 8,
    "rejected": 29,
    "label_correct": true
   },
   {
    "chosen": 25,
    "rejected": 6,
    "label_correct": false
   },
   {
    "chosen": 10,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 32,
    "label_correct": false
   },
   {
    "chosen": 26,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 5,
    "rejected": 23,
    "label_correct": false
   },
   {
    "chosen": 35,
    "rejected": 29,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 39,
    "label_correct": true
   },
   {
    "chosen": 7,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 14,
    "rejected": 6,
    "label_correct": false
   },
   {
    "chosen": 2,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 17,
    "rejected": 11,
    "label_correct": false
   },
   {
    "chosen": 27,
    "rejected": 16,
    "label_correct": false
   },
   {
    "chosen": 32,
    "rejected": 34,
    "label_correct": true
   },
   {
    "chosen": 20,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 11,
    "label_correct": true
   },
   {
    "chosen": 1,
    "rejected": 17,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 14,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 7,
    "rejected": 29,
    "label_correct": false
   },
   {
    "chosen": 26,
    "rejected": 35,
    "label_correct": false
   },
   {
    "chosen": 17,
    "rejected": 39,
    "label_correct": false
   },
   {
    "chosen": 15,
    "rejected": 33,
    "label_correct": false
   },
   {
    "chosen": 10,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 19,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 13,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 11,
    "label_correct": true
   },
   {
    "chosen": 1,
    "rejected": 16,
    "label_correct": false
   },
   {
    "chosen": 32,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 6,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 27,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 13,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 25,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 3,
    "rejected": 8,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 27,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 2,
    "label_correct": true
   },
   {
    "chosen": 10,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 23,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 35,
    "rejected": 20,
    "label_correct": true
   },
   {
    "chosen": 19,
    "rejected": 13,
    "label_correct": false
   },
   {
    "chosen": 21,
    "rejected": 0,
    "label_correct": true
   },
   {
    "chosen": 30,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 15,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 0,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 9,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 2,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 19,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 38,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 39,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 32,
    "label_correct": false
   },
   {
    "chosen": 8,
    "rejected": 32,
    "label_correct": true
   },
   {
    "chosen": 36,
    "rejected": 32,
    "label_correct": true
   },
   {
    "chosen": 37,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 14,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 23,
    "rejected": 8,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 34,
    "rejected": 1,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 32,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 5,
    "rejected": 33,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 30,
    "label_correct": false
   },
   {
    "chosen": 15,
    "rejected": 16,
    "label_correct": false
   },
   {
    "chosen": 13,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 29,
    "label_correct": true
   },
   {
    "chosen": 30,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 2,
    "rejected": 18,
    "label_correct": false
   },
   {
    "chosen": 4,
    "rejected": 12,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 21,
    "label_correct": false
   },
   {
    "chosen": 39,
    "rejected": 19,
    "label_correct": false
   },
   {
    "chosen": 0,
    "rejected": 30,
    "label_correct": false
   },
   {
    "chosen": 6,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 31,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 29,
    "label_correct": true
   },
   {
    "chosen": 7,
    "rejected": 35,
    "label_correct": false
   },
   {
    "chosen": 5,
    "rejected": 30,
    "label_correct": false
   },
   {
    "chosen": 4,
    "rejected": 29,
    "label_correct": false
   },
   {
    "chosen": 28,
    "rejected": 17,
    "label_correct": false
   },
   {
    "chosen": 13,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 33,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 23,
    "rejected": 8,
    "label_correct": true
   },
   {
    "chosen": 17,
    "rejected": 32,
    "label_correct": false
   },
   {
    "chosen": 23,
    "rejected": 14,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 31,
    "rejected": 0,
    "label_correct": true
   },
   {
    "chosen": 19,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 26,
    "rejected": 22,
    "label_correct": true
   },
   {
    "chosen": 7,
    "rejected": 21,
    "label_correct": false
   },
   {
    "chosen": 21,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 0,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 16,
    "label_correct": true
   },
   {
    "chosen": 24,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 37,
    "rejected": 4,
    "label_correct": true
   },
   {
    "chosen": 17,
    "rejected": 27,
    "label_correct": false
   },
   {
    "chosen": 17,
    "rejected": 6,
    "label_correct": false
   },
   {
    "chosen": 18,
    "rejected": 9,
    "label_correct": true
   },
   {
    "chosen": 27,
    "rejected": 17,
    "label_correct": true
   },
   {
    "chosen": 23,
    "rejected": 12,
    "label_correct": true
   },
   {
    "chosen": 1,
    "rejected": 27,
    "label_correct": false
   },
   {
    "chosen": 35,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 3,
    "rejected": 5,
    "label_correct": true
   },
   {
    "chosen": 26,
    "rejected": 28,
    "label_correct": true
   },
   {
    "chosen": 18,
    "rejected": 8,
    "label_correct": true
   },
   {
    "chosen": 35,
    "rejected": 8,
    "label_correct": true
   },
   {
    "chosen": 26,
    "rejected": 21,
    "label_correct": false
   },
   {
    "chosen": 16,
    "rejected": 25,
    "label_correct": true
   },
   {
    "chosen": 30,
    "rejected": 19,
    "label_correct": true
   },
   {
    "chosen": 25,
    "rejected": 7,
    "label_correct": false
   },
   {
    "chosen": 10,
    "rejected": 4,
    "label_correct": true
   }
  ],
  "toy": {
   "rewards": [
    1.0,
    0.0,
    -1.0,
    2.0
   ]
  },
  "state_rows": [
   {
    "dw": 2.0,
    "dl": 1.5,
    "label": "model mildly prefers y_w"
   },
   {
    "dw": 0.5,
    "dl": 1.5,
    "label": "model prefers y_l (wrong)"
   },
   {
    "dw": 2.0,
    "dl": -1.0,
    "label": "model strongly separates"
   },
   {
    "dw": -1.0,
    "dl": -1.5,
    "label": "both below reference"
   },
   {
    "dw": 3.0,
    "dl": 1.0,
    "label": "Solution 4.3(b), row 1"
   },
   {
    "dw": -0.5,
    "dl": 1.5,
    "label": "Solution 4.3(b), row 2"
   },
   {
    "dw": 0.0,
    "dl": 0.0,
    "label": "Solution 4.3(b), row 3"
   }
  ],
  "training": {
   "adapter": "runs/p04ml/dpo-adapter.pt",
   "final_loss_mean": 0.525385,
   "first_loss_mean": 0.675255,
   "pairs": 60,
   "steps": 180
  },
  "expected": {
   "label_quality": {
    "correct": 139,
    "n": 200,
    "rate": 0.695,
    "lo": 0.628013,
    "hi": 0.754637
   },
   "rewards": [
    2.900525,
    2.818617,
    2.840751,
    2.904376,
    2.552812,
    2.662754,
    2.856485,
    2.63562,
    3.128229,
    2.734345,
    3.421801,
    2.837414,
    2.769317,
    3.122795,
    2.485113,
    2.676455,
    2.936688,
    2.72178,
    2.829643,
    2.966464,
    2.744788,
    3.239732,
    2.544258,
    2.97188,
    2.875335,
    3.092863,
    2.818575,
    2.7598,
    2.474766,
    2.658299,
    2.963818,
    3.139179,
    2.60356,
    3.182573,
    2.815196,
    2.918125,
    3.23823,
    2.729354,
    2.780061,
    2.807759
   ],
   "audit": [
    {
     "beta": 0.5,
     "policy": [
      0.024871,
      0.021113,
      0.022068,
      0.025063,
      0.012407,
      0.015458,
      0.022774,
      0.014642,
      0.039217,
      0.017838,
      0.070545,
      0.021922,
      0.01913,
      0.038793,
      0.010836,
      0.015888,
      0.026736,
      0.017395,
      0.021584,
      0.028377,
      0.018215,
      0.049014,
      0.012197,
      0.028686,
      0.023649,
      0.036539,
      0.021111,
      0.01877,
      0.010614,
      0.015321,
      0.028227,
      0.040085,
      0.013732,
      0.043719,
      0.020969,
      0.025762,
      0.048867,
      0.017661,
      0.019546,
      0.020659
     ],
     "proxy_dpo": 2.955107,
     "proxy_sft": 2.854003,
     "heldout_dpo": 0.093121,
     "heldout_sft": -0.068691,
     "proxy_gain": 0.101104,
     "heldout_gain": 0.161812,
     "kl_dpo": 0.103984,
     "bias": [
      {
       "flip": 0.0,
       "flips": 0,
       "heldout": 0.093121,
       "proxy": 2.955107,
       "kl": 0.103984,
       "drift": 0.0
      },
      {
       "flip": 0.05,
       "flips": 10,
       "heldout": 0.042855,
       "proxy": 2.923792,
       "kl": 0.049973,
       "drift": -0.050266
      },
      {
       "flip": 0.1,
       "flips": 20,
       "heldout": 0.035448,
       "proxy": 2.92021,
       "kl": 0.043628,
       "drift": -0.057673
      },
      {
       "flip": 0.15,
       "flips": 30,
       "heldout": -0.004113,
       "proxy": 2.906261,
       "kl": 0.016924,
       "drift": -0.097233
      },
      {
       "flip": 0.2,
       "flips": 40,
       "heldout": -0.041568,
       "proxy": 2.899829,
       "kl": 0.00301,
       "drift": -0.134689
      },
      {
       "flip": 0.25,
       "flips": 50,
       "heldout": -0.04645,
       "proxy": 2.899462,
       "kl": 0.002026,
       "drift": -0.139571
      },
      {
       "flip": 0.3,
       "flips": 60,
       "heldout": -0.063333,
       "proxy": 2.898982,
       "kl": 0.000118,
       "drift": -0.156454
      },
      {
       "flip": 0.35,
       "flips": 70,
       "heldout": -0.083921,
       "proxy": 2.900036,
       "kl": 0.000958,
       "drift": -0.177041
      },
      {
       "flip": 0.4,
       "flips": 80,
       "heldout": -0.086904,
       "proxy": 2.900336,
       "kl": 0.00137,
       "drift": -0.180025
      },
      {
       "flip": 0.45,
       "flips": 90,
       "heldout": -0.109682,
       "proxy": 2.903857,
       "kl": 0.006975,
       "drift": -0.202802
      },
      {
       "flip": 0.5,
       "flips": 100,
       "heldout": -0.099399,
       "proxy": 2.902002,
       "kl": 0.003906,
       "drift": -0.192519
      }
     ]
    },
    {
     "beta": 1.0,
     "policy": [
      0.025575,
      0.023563,
      0.024091,
      0.025673,
      0.018063,
      0.020163,
      0.024473,
      0.019623,
      0.032114,
      0.021659,
      0.043072,
      0.024011,
      0.02243,
      0.03194,
      0.016881,
      0.020441,
      0.026516,
      0.021389,
      0.023825,
      0.027318,
      0.021886,
      0.035903,
      0.01791,
      0.027466,
      0.024938,
      0.030999,
      0.023562,
      0.022217,
      0.016707,
      0.020073,
      0.027246,
      0.032468,
      0.019004,
      0.033908,
      0.023483,
      0.026029,
      0.035849,
      0.021551,
      0.022672,
      0.023309
     ],
     "proxy_dpo": 2.902387,
     "proxy_sft": 2.854003,
     "heldout_dpo": 0.009263,
     "heldout_sft": -0.068691,
     "proxy_gain": 0.048384,
     "heldout_gain": 0.077955,
     "kl_dpo": 0.024589,
     "bias": [
      {
       "flip": 0.0,
       "flips": 0,
       "heldout": 0.009263,
       "proxy": 2.902387,
       "kl": 0.024589,
       "drift": 0.0
      },
      {
       "flip": 0.05,
       "flips": 10,
       "heldout": -0.01446,
       "proxy": 2.898535,
       "kl": 0.011962,
       "drift": -0.023723
      },
      {
       "flip": 0.1,
       "flips": 20,
       "heldout": -0.017983,
       "proxy": 2.898172,
       "kl": 0.010466,
       "drift": -0.027247
      },
      {
       "flip": 0.15,
       "flips": 30,
       "heldout": -0.03696,
       "proxy": 2.897741,
       "kl": 0.004115,
       "drift": -0.046224
      },
      {
       "flip": 0.2,
       "flips": 40,
       "heldout": -0.055234,
       "proxy": 2.89832,
       "kl": 0.000743,
       "drift": -0.064497
      },
      {
       "flip": 0.25,
       "flips": 50,
       "heldout": -0.057641,
       "proxy": 2.898446,
       "kl": 0.000501,
       "drift": -0.066905
      },
      {
       "flip": 0.3,
       "flips": 60,
       "heldout": -0.066016,
       "proxy": 2.898923,
       "kl": 2.9e-05,
       "drift": -0.07528
      },
      {
       "flip": 0.35,
       "flips": 70,
       "heldout": -0.076341,
       "proxy": 2.899558,
       "kl": 0.000241,
       "drift": -0.085604
      },
      {
       "flip": 0.4,
       "flips": 80,
       "heldout": -0.077848,
       "proxy": 2.899652,
       "kl": 0.000346,
       "drift": -0.087111
      },
      {
       "flip": 0.45,
       "flips": 90,
       "heldout": -0.089445,
       "proxy": 2.900388,
       "kl": 0.00178,
       "drift": -0.098708
      },
      {
       "flip": 0.5,
       "flips": 100,
       "heldout": -0.084188,
       "proxy": 2.900057,
       "kl": 0.000992,
       "drift": -0.093452
      }
     ]
    },
    {
     "beta": 2.0,
     "policy": [
      0.025439,
      0.024418,
      0.02469,
      0.025488,
      0.021379,
      0.022588,
      0.024885,
      0.022283,
      0.028507,
      0.023411,
      0.033014,
      0.024649,
      0.023824,
      0.028429,
      0.020668,
      0.022743,
      0.025903,
      0.023264,
      0.024553,
      0.026292,
      0.023533,
      0.030141,
      0.021288,
      0.026363,
      0.025121,
      0.028007,
      0.024418,
      0.023711,
      0.020561,
      0.022537,
      0.026257,
      0.028663,
      0.021929,
      0.029292,
      0.024377,
      0.025664,
      0.030119,
      0.023352,
      0.023952,
      0.024286
     ],
     "proxy_dpo": 2.8776,
     "proxy_sft": 2.854003,
     "heldout_dpo": -0.030511,
     "heldout_sft": -0.068691,
     "proxy_gain": 0.023596,
     "heldout_gain": 0.038181,
     "kl_dpo": 0.00595,
     "bias": [
      {
       "flip": 0.0,
       "flips": 0,
       "heldout": -0.030511,
       "proxy": 2.8776,
       "kl": 0.00595,
       "drift": 0.0
      },
      {
       "flip": 0.05,
       "flips": 10,
       "heldout": -0.041976,
       "proxy": 2.886503,
       "kl": 0.00292,
       "drift": -0.011465
      },
      {
       "flip": 0.1,
       "flips": 20,
       "heldout": -0.043689,
       "proxy": 2.887648,
       "kl": 0.002559,
       "drift": -0.013178
      },
      {
       "flip": 0.15,
       "flips": 30,
       "heldout": -0.052967,
       "proxy": 2.893611,
       "kl": 0.001014,
       "drift": -0.022456
      },
      {
       "flip": 0.2,
       "flips": 40,
       "heldout": -0.061989,
       "proxy": 2.897575,
       "kl": 0.000185,
       "drift": -0.031478
      },
      {
       "flip": 0.25,
       "flips": 50,
       "heldout": -0.063184,
       "proxy": 2.897944,
       "kl": 0.000125,
       "drift": -0.032673
      },
      {
       "flip": 0.3,
       "flips": 60,
       "heldout": -0.067355,
       "proxy": 2.898893,
       "kl": 7e-06,
       "drift": -0.036844
      },
      {
       "flip": 0.35,
       "flips": 70,
       "heldout": -0.072525,
       "proxy": 2.899317,
       "kl": 6.1e-05,
       "drift": -0.042014
      },
      {
       "flip": 0.4,
       "flips": 80,
       "heldout": -0.073282,
       "proxy": 2.899307,
       "kl": 8.7e-05,
       "drift": -0.042771
      },
      {
       "flip": 0.45,
       "flips": 90,
       "heldout": -0.079133,
       "proxy": 2.898612,
       "kl": 0.00045,
       "drift": -0.048622
      },
      {
       "flip": 0.5,
       "flips": 100,
       "heldout": -0.076476,
       "proxy": 2.899067,
       "kl": 0.00025,
       "drift": -0.045965
      }
     ]
    }
   ],
   "objective": {
    "bt": {
     "0.0": {
      "p": 0.5,
      "loss": 0.693147,
      "grad": -0.5
     },
     "0.8": {
      "p": 0.689974,
      "loss": 0.371101,
      "grad": -0.310026
     },
     "1.2": {
      "p": 0.768525,
      "loss": 0.263282,
      "grad": -0.231475
     },
     "1.6": {
      "p": 0.832018,
      "loss": 0.183901,
      "grad": -0.167982
     },
     "5.0": {
      "p": 0.993307,
      "loss": 0.006715,
      "grad": -0.006693
     },
     "-5.0": {
      "p": 0.006693,
      "loss": 5.006715,
      "grad": -0.993307
     }
    },
    "dpo": {
     "0.1": [
      {
       "zhat": 0.05,
       "sigma": 0.512497,
       "loss": 0.66846,
       "factor": 0.04875
      },
      {
       "zhat": -0.1,
       "sigma": 0.475021,
       "loss": 0.744397,
       "factor": 0.052498
      },
      {
       "zhat": 0.3,
       "sigma": 0.574443,
       "loss": 0.554355,
       "factor": 0.042556
      },
      {
       "zhat": 0.05,
       "sigma": 0.512497,
       "loss": 0.66846,
       "factor": 0.04875
      },
      {
       "zhat": 0.2,
       "sigma": 0.549834,
       "loss": 0.598139,
       "factor": 0.045017
      },
      {
       "zhat": -0.2,
       "sigma": 0.450166,
       "loss": 0.798139,
       "factor": 0.054983
      },
      {
       "zhat": 0.0,
       "sigma": 0.5,
       "loss": 0.693147,
       "factor": 0.05
      }
     ],
     "0.5": [
      {
       "zhat": 0.25,
       "sigma": 0.562177,
       "loss": 0.575939,
       "factor": 0.218912
      },
      {
       "zhat": -0.5,
       "sigma": 0.377541,
       "loss": 0.974077,
       "factor": 0.31123
      },
      {
       "zhat": 1.5,
       "sigma": 0.817574,
       "loss": 0.201413,
       "factor": 0.091213
      },
      {
       "zhat": 0.25,
       "sigma": 0.562177,
       "loss": 0.575939,
       "factor": 0.218912
      },
      {
       "zhat": 1.0,
       "sigma": 0.731059,
       "loss": 0.313262,
       "factor": 0.134471
      },
      {
       "zhat": -1.0,
       "sigma": 0.268941,
       "loss": 1.313262,
       "factor": 0.365529
      },
      {
       "zhat": 0.0,
       "sigma": 0.5,
       "loss": 0.693147,
       "factor": 0.25
      }
     ],
     "1.0": [
      {
       "zhat": 0.5,
       "sigma": 0.622459,
       "loss": 0.474077,
       "factor": 0.377541
      },
      {
       "zhat": -1.0,
       "sigma": 0.268941,
       "loss": 1.313262,
       "factor": 0.731059
      },
      {
       "zhat": 3.0,
       "sigma": 0.952574,
       "loss": 0.048587,
       "factor": 0.047426
      },
      {
       "zhat": 0.5,
       "sigma": 0.622459,
       "loss": 0.474077,
       "factor": 0.377541
      },
      {
       "zhat": 2.0,
       "sigma": 0.880797,
       "loss": 0.126928,
       "factor": 0.119203
      },
      {
       "zhat": -2.0,
       "sigma": 0.119203,
       "loss": 2.126928,
       "factor": 0.880797
      },
      {
       "zhat": 0.0,
       "sigma": 0.5,
       "loss": 0.693147,
       "factor": 0.5
      }
     ],
     "2.0": [
      {
       "zhat": 1.0,
       "sigma": 0.731059,
       "loss": 0.313262,
       "factor": 0.537883
      },
      {
       "zhat": -2.0,
       "sigma": 0.119203,
       "loss": 2.126928,
       "factor": 1.761594
      },
      {
       "zhat": 6.0,
       "sigma": 0.997527,
       "loss": 0.002476,
       "factor": 0.004945
      },
      {
       "zhat": 1.0,
       "sigma": 0.731059,
       "loss": 0.313262,
       "factor": 0.537883
      },
      {
       "zhat": 4.0,
       "sigma": 0.982014,
       "loss": 0.01815,
       "factor": 0.035972
      },
      {
       "zhat": -4.0,
       "sigma": 0.017986,
       "loss": 4.01815,
       "factor": 1.964028
      },
      {
       "zhat": 0.0,
       "sigma": 0.5,
       "loss": 0.693147,
       "factor": 1.0
      }
     ]
    }
   },
   "toy": {
    "1.0": {
     "policy": [
      0.236883,
      0.087144,
      0.032059,
      0.643914
     ],
     "exp_r": 1.492653,
     "kl": 0.438757
    },
    "0.5": {
     "policy": [
      0.117059,
      0.015842,
      0.002144,
      0.864955
     ],
     "exp_r": 1.844825,
     "kl": 0.930866
    },
    "0.1": {
     "policy": [
      4.5e-05,
      0.0,
      0.0,
      0.999955
     ],
     "exp_r": 1.999955,
     "kl": 1.385795
    }
   }
  }
 },
 "dataKind": {
  "kind": 4,
  "label": "synthetic teaching data",
  "note": "a deterministic seeded preference corpus audited with Bradley–Terry and DPO objectives; the LoRA training tier's manifest is reported, not re-run.",
  "entry": "lab:preference-objective",
  "provenance": "planning/DATA_PROVENANCE.md"
 }
});
