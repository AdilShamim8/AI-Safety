"""The canonical suite-size rule (session 15).

The suite-size pins (README phrases, the P01 quickstart formula, the
dashboard's test counter, the count-drift breakdown) must measure the
SAME thing in every environment. Session 15 introduced the first
ml-gated test file: with the ``ml`` dependency group installed it
collects N tests; without it (CI, the offline core) the module-level
``importorskip`` makes it collect zero. A raw collection count is
therefore environment-dependent — and a README that states one number
cannot satisfy both.

The rule this module fixes: the pinned suite size is the OFFLINE CORE
(the CI contract). Ml-gated files are excluded from every pinned count
and stated separately wherever the suite size is described. Every
counting site imports this list; adding a new ml-gated test file means
adding it here, once.
"""

#: Test files that require the ml dependency group (or downloaded
#: artifacts) and therefore collect zero tests in the offline core.
#: Their tests are real and run wherever the ml tier is executed — they
#: are simply not part of the offline suite-size pins.
ML_GATED_TESTS = ("tests/test_model_runtime.py",)
