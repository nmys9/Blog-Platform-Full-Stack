-- 1. Seed Admin User
MERGE INTO users u
    USING (SELECT 'admin@gmail.com' AS email FROM dual) s
    ON (u.email = s.email)
    WHEN NOT MATCHED THEN
        INSERT (id, email, password, first_name, last_name, role, bio, image, created_by, updated_by)
            VALUES (users_seq.NEXTVAL,
                    'admin@gmail.com',
                    '$2a$10$Thzl2FhGljki58uj6yZN0.u6.VIyyrqjtW0dIEcbX4ZHx5RrW2dd.', -- admin1234
                    'Admin',
                    'User',
                    'ADMIN',
                    'I am the system administrator.',
                    NULL,
                    'SYSTEM',
                    'SYSTEM');
COMMIT;