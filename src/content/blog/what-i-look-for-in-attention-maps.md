---
title: "Would the prediction survive a different background?"
date: 2026-04-09
permalink: /blog/what-i-look-for-in-attention-maps/
tags:
  - experiment note
  - computer vision
  - facial expression recognition
  - interpretability
---

Two classifiers agree on the same face. One heatmap is bright around the mouth. The other lights up a corner of the image. My first question is how I would make the two models disagree.

## Count the bright area carefully

For a nonnegative map with positive total mass, divide the mass inside a landmark mask by the total. Compare that fraction with the fraction of image area covered by the mask. A large region collects more mass even under a uniform map. Use the same crop, class target and resolution across comparisons.

## Then intervene

Hold the face fixed and change the background. Compare the target logit with a matched change elsewhere. Repeat across examples. Grad-CAM and a Transformer attention matrix are different objects. A bright region can suggest an experiment without proving which feature caused the decision.

## A numerical control for a convincing picture

Suppose a face mask covers 20% of the pixels and receives 40% of the nonnegative map mass. The enrichment relative to a uniform map is $0.40/0.20=2$. If I enlarge the mask to 50% and capture 60% of the mass, the raw fraction improves but enrichment falls to 1.2. I would fix the mask definition before looking at the results.

For an intervention let $s$ denote the same class logit in every run. Suppose the original logit is 3, a background edit leaves 1.8, and a matched control edit leaves 2.6. The extra drop is $(3-1.8)-(3-2.6)=0.8$. That number belongs to one image and two specific edits. Repeating paired edits across images lets me inspect their spread and whether the sign changes.

A synthetic border or an unnatural blur can shift predictions even if the removed content carried no evidence. I would vary the editing method as a control. For a different reason why a bright weight can mislead, try [changing one attention score](/blog/attention-as-a-weighted-sum/).

**Make a prediction**　What if the heatmap is identically zero?

<details><summary>Compare reasoning</summary>
<p>The mass ratio is undefined. Report the missing case instead of quietly treating it as zero attention to the face.</p>
</details>

### Further reading

[Project notes](/portfolio/facial-expression-recognition/) · [Attention](/blog/attention-as-a-weighted-sum/)
