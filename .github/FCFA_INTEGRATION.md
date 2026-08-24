# Intégration Fcfa & Design

Ce document explique comment intégrer les nouveaux fichiers ajoutés sur la branche feature/fcfa-author-redesign.

## Fichiers ajoutés
- assets/css/design.css — Nouveau style moderne et attractif
- assets/js/currency.js — Helper JS pour formater les montants en "Fcfa"
- .github/CONTRIBUTING.md — Ajout du nom de l'auteur

## Snippets à insérer dans vos pages HTML

### Head — ajouter dans <head> de vos pages HTML:

```html
<meta name="author" content="ScalpaFx _ESSANA NOMO">
<link rel="stylesheet" href="/assets/css/design.css">
```

### Footer — insérer juste avant </body>:

```html
<footer class="site-footer">
  <div class="container">
    <p>© <span id="year"></span> ScalpaFx _ESSANA NOMO — Simulateur BVMAC</p>
  </div>
</footer>

<script type="module">
  import { formatFcfa } from '/assets/js/currency.js';
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Auto-format elements marked with .amount and data-value
  document.querySelectorAll('.amount[data-value]').forEach(el => {
    const val = Number(el.dataset.value || 0);
    el.textContent = formatFcfa(val);
  });
</script>
```

## Usage et conseils
- Remplacez les affichages de montants dans vos templates par :
  <span class="amount" data-value="1250000"></span>
  ou utilisez formatFcfa() côté JS si les valeurs sont générées dynamiquement.
- Par défaut le format n'affiche pas de décimales (Fcfa entiers). Pour montrer des décimales, modifiez options.decimals.
- Si vos pages utilisent un chemin relatif aux assets, ajustez les URLs (/assets/...) selon l'arborescence.

## Vérifications après merge
1. Ouvrir la page principale et vérifier le footer
2. Vérifier que les éléments avec data-value sont formatés en Fcfa
3. Tester en responsive et sur plusieurs navigateurs

Si vous souhaitez, je peux modifier directement les fichiers HTML existants pour inclure les snippets (mais je n'ai pas identifié les chemins HTML exacts dans le repo). Dites-moi si je dois rechercher et appliquer ces inclusions automatiquement.