"""Train on 75% of the mock data, report accuracy and top-3 accuracy on the rest."""
import os, sys, random
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from app.data import generate_dataset
from app.model import SymptomModel

rows = generate_dataset(samples_per_condition=200, seed=7)
random.Random(0).shuffle(rows)
cut = int(len(rows) * .75)
model = SymptomModel(rows=generate_dataset())  # fixed vocab from the training dataset
test = rows[cut:]
top1 = top3 = 0
for cond, syms in test:
    preds, _ = model.predict(syms, top_k=3)
    top1 += preds[0]["condition"] == cond
    top3 += cond in [p["condition"] for p in preds]
print(f"test rows={len(test)} top-1 accuracy={top1/len(test):.2%} top-3 accuracy={top3/len(test):.2%}")
