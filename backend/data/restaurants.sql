DROP TABLE IF EXISTS dishes;
DROP TABLE IF EXISTS restaurants;
DROP TABLE IF EXISTS cuisines CASCADE;

CREATE TABLE cuisines (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE restaurants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price INTEGER NOT NULL,
    cuisine_id INTEGER NOT NULL,
    city VARCHAR(255) NOT NULL,
    image_url TEXT,
    FOREIGN KEY (cuisine_id) REFERENCES cuisines(id) ON DELETE CASCADE
);

CREATE TABLE dishes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    restaurant_id INTEGER NOT NULL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

-- ====================
-- Cuisines
-- ====================
INSERT INTO cuisines (name) VALUES
('Italian'),
('Japanese'),
('Mexican'),
('Korean'),
('Thai'),
('Chinese'),
('Indian'),
('Vietnamese'),
('Filipino'),
('Taiwanese'),
('French'),
('Spanish'),
('Greek'),
('Hawaiian'),
('American'),
('Other')
;

-- ====================
-- Restaurants
-- ====================
INSERT INTO restaurants (name, cuisine_id, price, city, image_url) VALUES
('Kokos', 4, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/_h2d2oGOb1a5fXFUmn4sCA/o.jpg'),
('Dplace', 4, 3, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/oLI3bkfbgNy-Cq3x_H1_7A/o.jpg'),
('Misoolkwan', 4, 1, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/UXiTcsZ3mamZDOil3ytFig/o.jpg'),
('Hanuman Thai', 5, 1, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/YNRKclFcEg0J1FYRJ3XIgA/o.jpg'),
('X-fish', 2, 3, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/Lsu7tCBkEPQ_eA11G9Ja7A/o.jpg'),
('Boiling point', 10, 2, 'Westminster', 'https://s3-media0.fl.yelpcdn.com/bphoto/IyKmGgXDEp6-QYSUJcQ4iQ/o.jpg'),
('Chubby Cattle', 2, 3, 'Rowland Heights', 'https://s3-media0.fl.yelpcdn.com/bphoto/Zk87sHHJ_p9JU7BWtlpRdQ/o.jpg'),
('Tacos Los Cholos', 3, 2, 'Anaheim', 'https://s3-media0.fl.yelpcdn.com/bphoto/qTyB5vAl-eQM07DyevJp7A/o.jpg'),
('King Chang', 4, 3, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/H_LMRWvRH-8qQwiAWlkKCA/o.jpg'),
('Shinsengumi', 2, 2, 'Fountain Valley', 'https://s3-media0.fl.yelpcdn.com/bphoto/7hW_zphDiQEmyDNViNM8nA/o.jpg'),
('ROL', 2, 2, 'Fountain Valley', 'https://s3-media0.fl.yelpcdn.com/bphoto/_Q4rBsfX6y-X-Ve04Bz3Xg/o.jpg'),
('Din Tai Fung', 6, 2, 'Costa Mesa', 'https://s3-media0.fl.yelpcdn.com/bphoto/Xtc1DdXGSVzJhjwhEwzLbA/o.jpg'),
('bbq chicken', 4, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/Yag6mq_3u_FvuKMhZg49QQ/o.jpg'),
('Kickin Crab', 8, 2, 'Westminster', 'https://cdn.saffire.com/images.ashx?t=ig&rid=VisitGarlandTX&i=dxzsrdsvwaazkc4.jpg&cb=5DD3593A'),
('Kaju', 4, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/LJWX5os9gEQjcgNK7NMr_A/o.jpg'),
('Brodard', 8, 2, 'Westminster', 'https://s3-media0.fl.yelpcdn.com/bphoto/f6GKFc1VScvPiGoVCpQk4w/o.jpg'),
('Huong Giang', 8, 2, 'Westminster','https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fdanangprivatecar.com%2Fwp-content%2Fuploads%2F2022%2F07%2FBanh-Ram-It-Hue-a-rustic-dish-of-Hue-people.jpg&f=1&nofb=1&ipt=d8eae80ffcbb9ef24626bd350406afebda45a2254c91af77d2224757ae3c52c9'),
('Oc & Lau', 8, 2, 'Westminster', 'https://s3-media0.fl.yelpcdn.com/bphoto/vOBp80kUhFsK-VnM7EMeCg/o.jpg'),
('Vox Kitchen', 8, 2, 'Westminster', 'https://s3-media0.fl.yelpcdn.com/bphoto/pbXTbhQzMVfYWo3fafbhww/o.jpg'),
('Grams', 4, 3, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/Bcp-HG-r8US2pUNguFMilw/o.jpg'),
('Slice House', 1, 2, 'Fountain Valley', 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmyburbank.com%2Fwp-content%2Fuploads%2F2024%2F09%2Fslicehouse-scaled.jpg&f=1&nofb=1&ipt=506247dd67fb3a94460d4963db5f6a8b7cc275a60d92ff37c0e393f2d18757a0'),
('Mokkoji', 2, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/SgndacxyckYfCo6N-62MFg/o.jpg'),
('Thirsty Cow', 4, 3, 'City of Industry', 'https://s3-media0.fl.yelpcdn.com/bphoto/cRXfVYxF2s8YyxhmBG34Nw/o.jpg'),
('Jin Cook', 4, 3, 'Buena Park', 'https://s3-media0.fl.yelpcdn.com/bphoto/OfMBe9vow_ttVixD74wk5Q/o.jpg'),
('Shootz', 14, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/WCUrAZEnfVN0GwCJE6ykhA/o.jpg'),
('Gui', 10, 2, 'Irvine', 'https://s3-media0.fl.yelpcdn.com/bphoto/iy5fShREe4ISKXq7Tm8EPw/o.jpg'),
('Shake Shack', 15, 1, 'Costa Mesa', 'https://s3-media0.fl.yelpcdn.com/bphoto/Y3Z2wI7YelVtx-6xwxShfg/o.jpg'),
('Chic Now', 8, 2, 'Stanton', 'https://s3-media0.fl.yelpcdn.com/bphoto/gAW-QZDk35rbI-8wL-BOeg/o.jpg'),
('The Wharf', 15, 2, 'Garden Grove', 'https://s3-media0.fl.yelpcdn.com/bphoto/B6GbZxKVwYppr1xNWq2IhA/o.jpg'),
('Darkroom', 15, 3, 'Santa Ana', 'https://s3-media0.fl.yelpcdn.com/bphoto/GBbHh3oMPPljOLy-CYFqkA/o.jpg'),
('Sake 2 Me', 2, 3, 'Cerritos', 'https://s3-media0.fl.yelpcdn.com/bphoto/TOZWoEJPJpmd7lz61ow0Vw/o.jpg'),
('INI', 2, 3, 'Fountain Valley', 'https://s3-media0.fl.yelpcdn.com/bphoto/e7NZca1LS0bxeXLuUMY0mQ/o.jpg'),
('NEP Cafe', 8, 3, 'Fountain Valley', 'https://s3-media0.fl.yelpcdn.com/bphoto/pSK6bVX7W3V1pseCStuDhg/o.jpg')
;

-- ====================
-- Dishes
-- ====================
INSERT INTO dishes (name, restaurant_id) VALUES
('Carbonara Rice Cake', 1),
('Grilled Chicken Gizzards', 1),
('OC Galbi', 2),
('Pork Belly', 3),
('Corn Cheese Pancake', 3),
('Massaman', 4),
('Pad Thai Boran', 4),
('Shrimp & Kurobuta Pork Spicy Wontons', 12),
('Noodles with Spicy Sauce', 12),
('Chocolate & Mochi Xiao Long Bao', 12),
('Cucumber Salad', 12),
('Chocolate & Mochi Xiao Long Bao', 12),
('Carbonara Ddeok-Bokki', 13),
('Spicy Fish Roe Pasta', 13),
('Banh Nam La', 17),
('Banh Ram It', 17),
('Vox Pear Salad', 19),
('Spicy Wontons', 19),
('House Garlic Noodle with Ribeye', 19),
('Figgy Piggy', 21),
('Sweet Gino', 21),
('Wise Guy', 21),
('Garlic Suyuk', 24),
('Kimchi Butter Shrimp', 25),
('Spam Brulee Musubi', 25),
('Hainan Chicken Rice', 28),
('Bone Marrow Pasta', 32)
;
