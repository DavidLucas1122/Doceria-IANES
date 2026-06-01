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
    porcao        VARCHAR(100)    NOT NULL,  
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
    'admin123'
);

INSERT INTO tbl_produto
    (nome, recheio, cobertura, massa, peso, preco, data_validade, status, porcao, quantidade, id_usuario)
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
    5,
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
    3,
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
    4,
    1
);

INSERT INTO tbl_descarte (data_descarte, id_usuario, id_produto) VALUES
('2025-06-04', 1, 5);


SELECT * FROM tbl_usuario;
SELECT * FROM tbl_produto;
SELECT * FROM tbl_descarte;

DELIMITER $$

CREATE TRIGGER trg_descartar_produto
AFTER INSERT ON tbl_descarte
FOR EACH ROW
BEGIN

    UPDATE tbl_produto
    SET status = 'Descartado'
    WHERE id_produto = NEW.id_produto;

END $$

DELIMITER ;
