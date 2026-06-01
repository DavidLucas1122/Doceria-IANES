-- ============================================================
-- Schema do banco de dados
-- ============================================================

SHOW databases;

use doceria_ianes;

CREATE TABLE tbl_usuario (
    id_usuario  INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    nome        VARCHAR(100)  NOT NULL,
    email       VARCHAR(150)  NOT NULL UNIQUE,
    senha       VARCHAR(100)  NOT NULL
);

-- ------------------------------------------------------------

CREATE TABLE tbl_produto (
    id_produto    INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    nome          VARCHAR(100)   NOT NULL,
    recheio       VARCHAR(100)   NOT NULL,
    cobertura     VARCHAR(100)   NOT NULL,
    massa         VARCHAR(100)   NOT NULL,
    peso          DECIMAL(6, 3)  NOT NULL,
    preco         DECIMAL(10, 2) NOT NULL,
    data_validade DATE           NOT NULL,
    status        VARCHAR(20)    NOT NULL, 
    porcao        VARCHAR(50)    NOT NULL,  
    quantidade    INT            NOT NULL DEFAULT 0,
    id_usuario    INT            NOT NULL,
        FOREIGN KEY (id_usuario) REFERENCES tbl_usuario (id_usuario)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- ------------------------------------------------------------

CREATE TABLE tbl_descarte (
    id_descarte    INT PRIMARY KEY  NOT NULL AUTO_INCREMENT,
    data_descarte  DATE NOT NULL,
    id_usuario     INT  NOT NULL,
    id_produto     INT  NOT NULL,
        FOREIGN KEY (id_usuario) REFERENCES tbl_usuario (id_usuario)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
        FOREIGN KEY (id_produto) REFERENCES tbl_produto (id_produto)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

INSERT INTO tbl_usuario (nome, email, senha) VALUES
(
    'Administrador',
    'admin@doceria.com',
    '$2b$12$K8Yd3z1QwVuLpXm6NtRs7uOeH4jF9gA2cB5dE0hI3lMnPoQrSt1Uv'
);

INSERT INTO tbl_produto
    (nome, recheio, cobertura, massa, peso, preco, data_validade, status, porcao, id_usuario)
VALUES
(
    'Bolo de Chocolate Trufado',
    'Trufa de chocolate ao leite',
    'Ganache de chocolate meio amargo',
    'Pão de ló de cacau',
    1.200,
    89.90,
    '2025-06-10',
    'ativo',
    '1 fatia (100g)',
    1
),
(
    'Torta de Limão Siciliano',
    'Creme de limão siciliano',
    'Merengue italiano',
    'Massa sablée',
    0.900,
    74.90,
    '2025-06-07',
    'ativo',
    '1 fatia (80g)',
    1
),
(
    'Cheesecake de Frutas Vermelhas',
    'Creme de cream cheese',
    'Calda de frutas vermelhas',
    'Base de biscoito amanteigado',
    1.000,
    94.90,
    '2025-06-05',
    'ativo',
    '1 fatia (90g)',
    1
);

INSERT INTO tbl_descarte (data_descarte, id_usuario, id_produto) VALUES
('2025-06-04', 1, 2);

UPDATE tbl_produto
SET status = 'Descartado'
WHERE id_produto = 2;

select * from tbl_produto;	
select * from tbl_usuario;
select * from tbl_descarte;
