CREATE TABLE categorias (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10, 2) NOT NULL,
    preco_antigo DECIMAL(10, 2) NULL,
    estoque INT NOT NULL DEFAULT 0,
    imagem_url VARCHAR(500),
    categoria_id INT NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_produtos_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id),
    CONSTRAINT chk_preco CHECK (preco >= 0),
    CONSTRAINT chk_preco_antigo CHECK (preco_antigo IS NULL OR preco_antigo >= preco),
    CONSTRAINT chk_estoque CHECK (estoque >= 0)
);