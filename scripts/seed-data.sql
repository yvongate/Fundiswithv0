-- Données d'exemple pour le blog Fundis

-- Insertion des catégories
INSERT INTO categories (nom, slug, description, ordre) VALUES
('SEO', 'seo', 'Optimisation pour les moteurs de recherche', 1),
('Conversion', 'conversion', 'Optimisation du taux de conversion', 2),
('Design', 'design', 'Design web et UX/UI', 3),
('Analytics', 'analytics', 'Analyse de données et performance', 4),
('Marketing Digital', 'marketing-digital', 'Stratégies de marketing en ligne', 5)
ON CONFLICT (slug) DO NOTHING;

-- Insertion des tags
INSERT INTO tags (nom, slug) VALUES
('Google', 'google'),
('WordPress', 'wordpress'),
('E-commerce', 'e-commerce'),
('Mobile', 'mobile'),
('Performance', 'performance'),
('UX', 'ux'),
('Abidjan', 'abidjan'),
('Côte d''Ivoire', 'cote-ivoire'),
('Référencement', 'referencement'),
('Site Web', 'site-web')
ON CONFLICT (slug) DO NOTHING;

-- Insertion d'articles d'exemple
INSERT INTO articles (
  titre, 
  slug, 
  contenu, 
  resume, 
  image_url, 
  image_alt,
  meta_description,
  meta_keywords,
  publie, 
  en_avant, 
  date_publication, 
  auteur, 
  category_id, 
  temps_lecture
) VALUES
(
  'Comment optimiser votre site web pour le SEO en 2024',
  'optimiser-site-web-seo-2024',
  '# Comment optimiser votre site web pour le SEO en 2024

Le référencement naturel (SEO) évolue constamment. En 2024, plusieurs facteurs clés déterminent le succès de votre stratégie SEO.

## 1. L''expérience utilisateur avant tout

Google privilégie désormais les sites qui offrent une excellente expérience utilisateur :
- Temps de chargement rapide
- Design responsive
- Navigation intuitive
- Contenu de qualité

## 2. L''importance du contenu local

Pour les entreprises à Abidjan et en Côte d''Ivoire, le SEO local est crucial :
- Optimisation Google My Business
- Contenu géolocalisé
- Avis clients positifs

## 3. Les Core Web Vitals

Ces métriques de performance sont essentielles :
- Largest Contentful Paint (LCP)
- First Input Delay (FID)
- Cumulative Layout Shift (CLS)

Chez Fundis, nous maîtrisons ces techniques pour propulser votre site en première page de Google.',
  'Découvrez les meilleures stratégies SEO 2024 pour améliorer votre référencement naturel et attirer plus de clients qualifiés.',
  '/images/mock.png',
  'Optimisation SEO site web 2024',
  'Optimisez votre site web pour le SEO en 2024 avec les dernières techniques de référencement naturel. Guide complet par l''agence Fundis.',
  'SEO, référencement naturel, optimisation site web, Google, Abidjan, Côte d''Ivoire',
  true,
  true,
  CURRENT_DATE - INTERVAL '5 days',
  'Équipe Fundis',
  1,
  8
),
(
  'Augmenter vos conversions : 10 techniques qui fonctionnent',
  'augmenter-conversions-techniques-efficaces',
  '# Augmenter vos conversions : 10 techniques qui fonctionnent

Transformer vos visiteurs en clients est l''objectif ultime de tout site web. Voici 10 techniques éprouvées pour booster vos conversions.

## 1. Optimisez vos call-to-action

Des boutons d''action clairs et visibles peuvent augmenter vos conversions de 30% :
- Couleurs contrastées
- Texte incitatif
- Placement stratégique

## 2. Réduisez les frictions

Simplifiez le parcours utilisateur :
- Formulaires courts
- Processus de commande simplifié
- Chargement rapide

## 3. Utilisez la preuve sociale

Les témoignages clients augmentent la confiance :
- Avis authentiques
- Logos de clients
- Études de cas

## 4. Testez et mesurez

L''A/B testing est essentiel pour optimiser continuellement vos performances.

Chez Fundis, nous avons aidé nos clients à augmenter leurs conversions de 150% en moyenne.',
  'Découvrez 10 techniques éprouvées pour augmenter le taux de conversion de votre site web et transformer plus de visiteurs en clients.',
  '/images/mock2.png',
  'Techniques d''optimisation des conversions',
  'Augmentez vos conversions avec 10 techniques éprouvées. Guide pratique pour transformer vos visiteurs en clients par l''agence Fundis.',
  'conversion, optimisation, taux de conversion, CRO, marketing digital, Abidjan',
  true,
  false,
  CURRENT_DATE - INTERVAL '2 days',
  'Équipe Fundis',
  2,
  6
)
ON CONFLICT (slug) DO NOTHING;

-- Liaison articles-tags
INSERT INTO article_tags (article_id, tag_id)
SELECT a.id, t.id
FROM articles a, tags t
WHERE (a.slug = 'optimiser-site-web-seo-2024' AND t.slug IN ('google', 'referencement', 'site-web', 'abidjan'))
   OR (a.slug = 'augmenter-conversions-techniques-efficaces' AND t.slug IN ('e-commerce', 'performance', 'ux', 'site-web'))
ON CONFLICT (article_id, tag_id) DO NOTHING;
