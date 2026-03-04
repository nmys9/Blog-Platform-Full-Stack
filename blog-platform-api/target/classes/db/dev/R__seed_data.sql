-- 1. Seed Categories
MERGE INTO categories c
    USING (SELECT 'BackEnd' AS name FROM dual) s
    ON (c.name = s.name)
    WHEN NOT MATCHED THEN
        INSERT (id, name, created_by, updated_by)
            VALUES (categories_seq.NEXTVAL, 'BackEnd', 'SYSTEM', 'SYSTEM');

MERGE INTO categories c
    USING (SELECT 'FrontEnd' AS name FROM dual) s
    ON (c.name = s.name)
    WHEN NOT MATCHED THEN
        INSERT (id, name, created_by, updated_by)
            VALUES (categories_seq.NEXTVAL, 'FrontEnd', 'SYSTEM', 'SYSTEM');

MERGE INTO categories c
    USING (SELECT 'Software Development' AS name FROM dual) s
    ON (c.name = s.name)
    WHEN NOT MATCHED THEN
        INSERT (id, name, created_by, updated_by)
            VALUES (categories_seq.NEXTVAL, 'Software Development', 'SYSTEM', 'SYSTEM');

MERGE INTO categories c
    USING (SELECT 'Database Management' AS name FROM dual) s
    ON (c.name = s.name)
    WHEN NOT MATCHED THEN
        INSERT (id, name, created_by, updated_by)
            VALUES (categories_seq.NEXTVAL, 'Database Management', 'SYSTEM', 'SYSTEM');

MERGE INTO categories c
    USING (SELECT 'Mobile Applications' AS name FROM dual) s
    ON (c.name = s.name)
    WHEN NOT MATCHED THEN
        INSERT (id, name, created_by, updated_by)
            VALUES (categories_seq.NEXTVAL, 'Mobile Applications', 'SYSTEM', 'SYSTEM');

COMMIT;

MERGE INTO users u
    USING (
        SELECT 'ali.hassan@example.com' as email, 'Ali' as f, 'Hassan' as l, 'Cybersecurity student and blogger.' as b FROM dual UNION ALL
        SELECT 'sara.ahmed@example.com' as email, 'Sara' as f, 'Ahmed' as l, 'Backend Developer & Microservices fan.' as b FROM dual UNION ALL
        SELECT 'noor.ictc@example.com' as email, 'Noor' as f, 'ICTC' as l, 'Full Stack Developer & Angular Expert.' as b FROM dual UNION ALL
        SELECT 'omar.tech@example.com' as email, 'Omar' as f, 'Tech' as l, 'Database Administrator.' as b FROM dual UNION ALL
        SELECT 'admin@blog.com' as email, 'Admin' as f, 'System' as l, 'System Administrator.' as b FROM dual
    ) s ON (u.email = s.email)
    WHEN NOT MATCHED THEN
        INSERT (id, email, password, first_name, last_name, bio, role, created_by, updated_by)
            VALUES (users_seq.NEXTVAL, s.email, '$2a$10$8.UnVuG9HHgffUDAlk8Kn.2NvEnfN.0T0Z6jS5Xn9x8.C6h8Y6p66', s.f, s.l, s.b,
                    CASE WHEN s.email LIKE 'admin%' THEN 'ADMIN' ELSE 'USER' END, 'SYSTEM', 'SYSTEM');
COMMIT;