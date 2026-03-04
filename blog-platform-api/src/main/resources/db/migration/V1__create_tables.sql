--Sequences
CREATE SEQUENCE users_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE posts_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE categories_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE comments_seq START WITH 1 INCREMENT BY 1;

--Users Table
CREATE TABLE users (
    id         NUMBER        DEFAULT users_seq.NEXTVAL NOT NULL,
    email      VARCHAR2(255) NOT NULL,
    password   VARCHAR2(255) NOT NULL,
    first_name VARCHAR2(100) NOT NULL,
    last_name  VARCHAR2(100) NOT NULL,
    image      BLOB,
    bio        VARCHAR2(1000),
    role       VARCHAR2(20)  DEFAULT 'USER' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_by VARCHAR2(255),
    updated_by VARCHAR2(255),
    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uk_users_email UNIQUE (email),
    CONSTRAINT ck_users_role CHECK (role IN ('ADMIN', 'USER'))
);

-- Category Table
CREATE TABLE categories (
    id          NUMBER           DEFAULT categories_seq.NEXTVAL NOT NULL,
    name        VARCHAR2(100)    NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_by VARCHAR2(255),
    updated_by VARCHAR2(255),
    CONSTRAINT pk_categories PRIMARY KEY (id),
    CONSTRAINT uk_categories_name UNIQUE (name)
);

-- Posts Table
CREATE TABLE posts (
    id          NUMBER          DEFAULT posts_seq.NEXTVAL NOT NULL,
    title       VARCHAR2(500)   NOT NULL,
    content     CLOB            NOT NULL,
    user_id     NUMBER          NOT NULL,
    category_id NUMBER          NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_by VARCHAR2(255),
    updated_by VARCHAR2(255),
    CONSTRAINT pk_posts PRIMARY KEY (id),
    CONSTRAINT fk_posts_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_posts_categories FOREIGN KEY (category_id) REFERENCES categories (id)
);

-- Comments Table
CREATE TABLE comments (
    id         NUMBER           DEFAULT comments_seq.NEXTVAL NOT NULL,
    content    VARCHAR2(1000)   NOT NULL,
    post_id    NUMBER           NOT NULL ,
    user_id    NUMBER           NOT NULL ,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_by VARCHAR2(255),
    updated_by VARCHAR2(255),
    CONSTRAINT pk_comments PRIMARY KEY (id),
    CONSTRAINT fk_comments_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES users(id)
)