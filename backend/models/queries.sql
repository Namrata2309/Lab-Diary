-- ==========================================
-- CALLSHEETS
-- ==========================================

CREATE TABLE callsheets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    callsheet_code VARCHAR(100) UNIQUE,
    description TEXT,

    is_received_in_lab BOOLEAN DEFAULT FALSE,
    received_at DATETIME NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- SYSTEMS
-- ==========================================

CREATE TABLE systems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE
);


-- ==========================================
-- SUBSYSTEMS
-- ==========================================

CREATE TABLE subsystems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    system_id INT,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (system_id)
        REFERENCES systems(id)
);


-- ==========================================
-- PIUS
-- ==========================================

CREATE TABLE pius (
    id INT AUTO_INCREMENT PRIMARY KEY,

    system_id INT NULL,
    subsystem_id INT NULL,

    name VARCHAR(100),
    code VARCHAR(50),

    is_custom BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (system_id)
        REFERENCES systems(id),

    FOREIGN KEY (subsystem_id)
        REFERENCES subsystems(id)
);


-- ==========================================
-- UNITS / CARDS
-- ==========================================

CREATE TABLE units_cards (
    id INT AUTO_INCREMENT PRIMARY KEY,

    piu_id INT,

    type ENUM('UNIT','CARD'),

    name VARCHAR(100),
    code VARCHAR(50),

    is_custom BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (piu_id)
        REFERENCES pius(id)
);


-- ==========================================
-- COMPONENTS
-- ==========================================

CREATE TABLE components (
    id INT AUTO_INCREMENT PRIMARY KEY,

    unit_card_id INT,

    name VARCHAR(100),
    code VARCHAR(50),

    is_custom BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (unit_card_id)
        REFERENCES units_cards(id)
);


-- ==========================================
-- COMPONENT PARAMETERS
-- ==========================================

CREATE TABLE component_parameters (
    id INT AUTO_INCREMENT PRIMARY KEY,

    component_id INT,

    parameter_name VARCHAR(100),
    unit VARCHAR(50),

    FOREIGN KEY (component_id)
        REFERENCES components(id)
);


-- ==========================================
-- RELIABILITY CATEGORIES
-- ==========================================

CREATE TABLE reliability_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,

    code VARCHAR(10) UNIQUE,

    name VARCHAR(100),

    description TEXT,

    priority_level INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- FAILURE CLASSIFICATIONS
-- ==========================================

CREATE TABLE failure_classifications (
    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100),

    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- ENGINEERS
-- ==========================================

CREATE TABLE engineers (
    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100),

    employee_code VARCHAR(50) UNIQUE,

    department VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- LAB DIARY
-- ==========================================

CREATE TABLE lab_diary (

    id INT AUTO_INCREMENT PRIMARY KEY,

    callsheet_id INT NOT NULL,

    engineer_id INT NOT NULL,

    system_id INT NULL,
    subsystem_id INT NULL,
    piu_id INT NULL,
    unit_card_id INT NULL,
    component_id INT NULL,

    failure_classification_id INT NULL,
    reliability_category_id INT NULL,

    failure_description TEXT,
    investigation TEXT,
    root_cause TEXT,
    solution TEXT,

    tests_performed TEXT,

    engineer_remark TEXT,

    investigated_by VARCHAR(100),

    status ENUM(
        'RECEIVED',
        'UNDER_INVESTIGATION',
        'WAITING_PARTS',
        'REPAIRED',
        'CLOSED'
    ) DEFAULT 'RECEIVED',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (callsheet_id)
        REFERENCES callsheets(id),

    FOREIGN KEY (system_id)
        REFERENCES systems(id),

    FOREIGN KEY (subsystem_id)
        REFERENCES subsystems(id),

    FOREIGN KEY (piu_id)
        REFERENCES pius(id),

    FOREIGN KEY (unit_card_id)
        REFERENCES units_cards(id),

    FOREIGN KEY (component_id)
        REFERENCES components(id),

    FOREIGN KEY (failure_classification_id)
        REFERENCES failure_classifications(id),

    FOREIGN KEY (reliability_category_id)
        REFERENCES reliability_categories(id),

    FOREIGN KEY (engineer_id)
        REFERENCES engineers(id)
);


-- ==========================================
-- COMPONENT VALUES
-- ==========================================

CREATE TABLE component_values (

    id INT AUTO_INCREMENT PRIMARY KEY,

    lab_diary_id INT,

    parameter_id INT,

    value VARCHAR(100),

    FOREIGN KEY (lab_diary_id)
        REFERENCES lab_diary(id)
        ON DELETE CASCADE,

    FOREIGN KEY (parameter_id)
        REFERENCES component_parameters(id)
);


-- ==========================================
-- LAB DIARY IMAGES
-- ==========================================

CREATE TABLE lab_diary_images (

    id INT AUTO_INCREMENT PRIMARY KEY,

    lab_diary_id INT NOT NULL,

    kind ENUM(
        'INVESTIGATION',
        'SOLUTION'
    ) NOT NULL,

    url VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (lab_diary_id)
        REFERENCES lab_diary(id)
        ON DELETE CASCADE
); 