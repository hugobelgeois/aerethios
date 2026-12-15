<script lang="ts">
  import { applyBase } from "$lib/basePath";
</script>

<svelte:head>
  <title>{"Bestiaire"}</title>
  <meta name="description" content={"Les créatures du monde se regroupent en différentes catégories. Un Arvens ou un Templis se doit de connaître les catégories qui le concernent s'il souhaite être efficace dans son domaine. Créatures…"} />
  <meta property="og:type" content={"article"} />
  <meta property="og:title" content={"Bestiaire"} />
  <meta property="og:description" content={"Les créatures du monde se regroupent en différentes catégories. Un Arvens ou un Templis se doit de connaître les catégories qui le concernent s'il souhaite être efficace dans son domaine. Créatures…"} />
  <meta property="og:site_name" content={"Aerethios"} />
  <meta name="twitter:card" content={"summary"} />
</svelte:head>

<article class="md-page">
  <header class="md-header">
    <h1>{"Bestiaire"}</h1>
  </header>
  <div class="markdown-rendered">
    {@html "<blockquote dir=\"auto\">\n<p>Les créatures du monde se regroupent en différentes catégories.<br>\nUn Arvens ou un Templis se doit de connaître les catégories qui le concernent s'il souhaite être efficace dans son domaine.</p>\n</blockquote>\n<hr>\n<h1 data-heading=\"Créatures Terrestres\" dir=\"auto\" id=\"creatures-terrestres\">Créatures Terrestres</h1>\n<p dir=\"auto\">Entités combattues par les Arvens à l'aide de méthodes de combat conventionnelles.</p>\n<ul>\n<li dir=\"auto\">\n<p>Humanoïdes</p>\n<ul>\n<li dir=\"auto\">Humain</li>\n<li dir=\"auto\">Nain</li>\n<li dir=\"auto\">Elfe</li>\n<li dir=\"auto\">Orc</li>\n<li dir=\"auto\">Calico</li>\n</ul>\n</li>\n<li dir=\"auto\">\n<p>Hybrides</p>\n<ul>\n<li dir=\"auto\">Mutations / Maladies\n<ul>\n<li dir=\"auto\">Vampire</li>\n</ul>\n</li>\n<li dir=\"auto\">Evolutifs\n<ul>\n<li dir=\"auto\">Naga</li>\n</ul>\n</li>\n<li dir=\"auto\">Symbiotiques</li>\n<li dir=\"auto\">Hommes-bêtes</li>\n<li dir=\"auto\">Chimères</li>\n</ul>\n</li>\n<li dir=\"auto\">\n<p>Magiques</p>\n<ul>\n<li dir=\"auto\">Invocation</li>\n<li dir=\"auto\">Elémentaire</li>\n<li dir=\"auto\">Mimics</li>\n</ul>\n</li>\n<li dir=\"auto\">\n<p>Mythiques</p>\n<ul>\n<li dir=\"auto\">Ange</li>\n<li dir=\"auto\">Démon</li>\n<li dir=\"auto\">Draconide</li>\n</ul>\n</li>\n<li dir=\"auto\">\n<p>Naturels</p>\n<ul>\n<li dir=\"auto\">Bête</li>\n<li dir=\"auto\">Insectoïde</li>\n<li dir=\"auto\">Nécrophages</li>\n</ul>\n</li>\n<li dir=\"auto\">\n<p>Plantes</p>\n<ul>\n<li dir=\"auto\">Fixées</li>\n<li dir=\"auto\">Animées</li>\n<li dir=\"auto\">Parasites</li>\n</ul>\n</li>\n</ul>\n<hr>\n<h1 data-heading=\"Créatures Planaires\" dir=\"auto\" id=\"creatures-planaires\">Créatures Planaires</h1>\n<p dir=\"auto\">Entités combattues par les Templis</p>\n<ul>\n<li dir=\"auto\">Gobelins</li>\n<li dir=\"auto\">Esprits</li>\n<li dir=\"auto\">Spectres</li>\n<li dir=\"auto\">Dieux</li>\n<li dir=\"auto\">Possédés</li>\n<li dir=\"auto\">Ressuscités</li>\n<li dir=\"auto\">Liches</li>\n</ul>\n<hr>\n<h1 data-heading=\"Altérations\" dir=\"auto\" id=\"alterations\">Altérations</h1>\n<ul>\n<li dir=\"auto\">Imbibé de magie (développe des abilités magiques posistives)</li>\n<li dir=\"auto\">Renforcé (les os sortent du corps pour faire un exo-squelette)</li>\n<li dir=\"auto\">Nécrosé de magie (comportement anormaux, régénération rapide, sorte de cancer)</li>\n<li dir=\"auto\">Parasité/ Symbioté</li>\n<li dir=\"auto\">Sacré</li>\n<li dir=\"auto\">Totémique (lié à un culte, sa force croît avec le nombre d’adorateurs ou de sacrifices)</li>\n<li dir=\"auto\">Cyclique (change d’apparence et de pouvoirs selon un cycle)</li>\n</ul>\n<hr>\n<h1 data-heading=\"Tailles\" dir=\"auto\" id=\"tailles\">Tailles</h1>\n<ul>\n<li dir=\"auto\">Minuscule (rat, chauve-souris, familier)</li>\n<li dir=\"auto\">Petit (chien, gobelin, loup)</li>\n<li dir=\"auto\">Normal (humain, orc, ogre jeune)</li>\n<li dir=\"auto\">Grand (ours, troll, wyverne)</li>\n<li dir=\"auto\">Énorme (hydre, éléphant, ogroides puissants)</li>\n<li dir=\"auto\">Titanesque (dragons anciens, colosses, avatars des dieux)</li>\n</ul>"}
  </div>
</article>
