USE canteen_db;

-- 1. Insert Users & Employees & Wallets
INSERT INTO users (username, password_hash, role_id) VALUES ('admin', 'admin', 1);
SET @admin_user_id = LAST_INSERT_ID();
INSERT INTO employees (user_id, employee_code, full_name, email, mobile, department, designation) 
VALUES (@admin_user_id, 'EMP001', 'Super Admin', 'admin@canteen.wb.gov.in', '9876543210', 'Administration', 'Administrator');

INSERT INTO users (username, password_hash, role_id) VALUES ('employee', 'employee', 2);
SET @emp_user_id = LAST_INSERT_ID();
INSERT INTO employees (user_id, employee_code, full_name, email, mobile, department, designation) 
VALUES (@emp_user_id, 'EMP002', 'Amit Kumar', 'amit.kumar@canteen.wb.gov.in', '9876543211', 'Finance', 'Accounts Officer');
SET @emp_employee_id = LAST_INSERT_ID();

INSERT INTO wallets (employee_id, balance) VALUES (@emp_employee_id, 350.00);

-- 2. Insert Menu Items
-- Breakfast Items (category_id = 1)
INSERT INTO menu_items (category_id, item_name, description, price, available_qty, is_active) VALUES
(1, 'Poha + Tea', 'Lightly fried flattened rice with peanuts, spices, and a hot cup of tea.', 30.00, 100, 1),
(1, 'Idli Sambhar', 'Steamed rice cakes served with flavorful lentil soup and coconut chutney.', 40.00, 80, 1),
(1, 'Aloo Paratha', 'Griddle-baked flatbread stuffed with spiced mashed potatoes, served with pickle.', 35.00, 120, 1);

-- Lunch Items (category_id = 2)
INSERT INTO menu_items (category_id, item_name, description, price, available_qty, is_active) VALUES
(2, 'Veg Thali', 'Rice, Dal, 2 Veg Sabji, Roti, Pickle, and Sweet.', 80.00, 200, 1),
(2, 'Paneer Special Thali', 'Jeera Rice, Butter Roti, Paneer Butter Masala, Dal Makhani, Salad, and Sweet.', 120.00, 150, 1),
(2, 'Chicken Thali', 'Rice, Dal, Chicken Curry (3 pcs), Roti, Salad, and Sweet.', 140.00, 180, 1);

-- Snacks Items (category_id = 3)
INSERT INTO menu_items (category_id, item_name, description, price, available_qty, is_active) VALUES
(3, 'Samosa + Tea', 'Two pieces of crispy potato-stuffed samosa served with mint-tamarind chutney and hot tea.', 20.00, 150, 1),
(3, 'Veg Cutlet', 'Deep fried spiced vegetable patties served with ketchup.', 25.00, 100, 1),
(3, 'Veg Chowmein', 'Stir-fried noodles with mixed vegetables and oriental spices.', 45.00, 90, 1);
