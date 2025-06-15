-- Création des tables pour le blog Fundis

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  ordre INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des tags
CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des articles
CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  titre VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  contenu TEXT NOT NULL,
  resume TEXT,
  image_url VARCHAR(500),
  image_alt VARCHAR(255),
  meta_description VARCHAR(160),
  meta_keywords VARCHAR(255),
  publie BOOLEAN DEFAULT FALSE,
  en_avant BOOLEAN DEFAULT FALSE,
  date_publication DATE DEFAULT CURRENT_DATE,
  auteur VARCHAR(255) DEFAULT 'Équipe Fundis',
  category_id INTEGER REFERENCES categories(id),
  temps_lecture INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table de liaison articles-tags
CREATE TABLE IF NOT EXISTS article_tags (
  id SERIAL PRIMARY KEY,
  article_id INTEGER REFERENCES articles(id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
  UNIQUE(article_id, tag_id)
);

-- Table des commentaires
CREATE TABLE IF NOT EXISTS commentaires (
  id SERIAL PRIMARY KEY,
  contenu TEXT NOT NULL,
  nom VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  site_web VARCHAR(255),
  approuve BOOLEAN DEFAULT FALSE,
  article_id INTEGER REFERENCES articles(id) ON DELETE CASCADE,
  parent_id INTEGER REFERENCES commentaires(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_publie ON articles(publie);
CREATE INDEX IF NOT EXISTS idx_articles_date_publication ON articles(date_publication DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_commentaires_article ON commentaires(article_id);
CREATE INDEX IF NOT EXISTS idx_commentaires_approuve ON commentaires(approuve);

-- Triggers pour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tags_updated_at BEFORE UPDATE ON tags FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_commentaires_updated_at BEFORE UPDATE ON commentaires FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
