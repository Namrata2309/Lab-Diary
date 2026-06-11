CREATE TABLE callsheets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    callsheet_code VARCHAR(100) UNIQUE,
    description TEXT
);

CREATE TABLE systems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE
);

CREATE TABLE subsystems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    system_id INT,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (system_id) REFERENCES systems(id)
);

CREATE TABLE pius (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subsystem_id INT,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (subsystem_id) REFERENCES subsystems(id)
);

CREATE TABLE units_cards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    piu_id INT,
    type ENUM('UNIT', 'CARD'),
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (piu_id) REFERENCES pius(id)
);

CREATE TABLE components (
    id INT AUTO_INCREMENT PRIMARY KEY,
    unit_card_id INT,
    name VARCHAR(100),
    code VARCHAR(50),
    is_custom BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (unit_card_id) REFERENCES units_cards(id)
);

CREATE TABLE component_parameters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    component_id INT,
    parameter_name VARCHAR(100),
    unit VARCHAR(50),
    FOREIGN KEY (component_id) REFERENCES components(id)
);

CREATE TABLE reliability_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(10) UNIQUE,
    name VARCHAR(100),
    description TEXT,
    priority_level INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE engineers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    employee_code VARCHAR(50) UNIQUE,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lab_diary (
    id INT AUTO_INCREMENT PRIMARY KEY,
    callsheet_id INT,
    system_id INT,
    subsystem_id INT,
    piu_id INT,
    unit_card_id INT,
    component_id INT,
    failure_classification_id INT,
    reliability_category_id INT,
    engineer_id INT,
    failure_description TEXT,
    investigation TEXT,
    solution TEXT,
    engineer_remark TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (failure_classification_id)
        REFERENCES failure_classifications(id),
    FOREIGN KEY (reliability_category_id)
        REFERENCES reliability_categories(id),
    FOREIGN KEY (engineer_id)
        REFERENCES engineers(id)
);

CREATE TABLE component_values (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lab_diary_id INT,
    parameter_id INT,
    value VARCHAR(100),
    FOREIGN KEY (lab_diary_id) REFERENCES lab_diary(id),
    FOREIGN KEY (parameter_id) REFERENCES component_parameters(id)
);

CREATE TABLE lab_diary_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lab_diary_id INT NOT NULL,
    kind ENUM('INVESTIGATION', 'SOLUTION') NOT NULL,
    url VARCHAR(255) NOT NULL,
    FOREIGN KEY (lab_diary_id) REFERENCES lab_diary(id)
);  