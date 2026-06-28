import express from "express";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        await Product.deleteMany();
        await Category.deleteMany();

        const categories = await Category.insertMany([
            { name: "Laptop" },
            { name: "Gaming" },
            { name: "Business" },
            { name: "Convertible" },
            { name: "Ultrabook" },
            { name: "Workstation" },
            { name: "2-in-1" },
            { name: "Creator" },
            { name: "Lightweight" },
            { name: "Premium" }
        ]);

        const catMap = {};
        categories.forEach(cat => {
            catMap[cat.name] = cat.name;
        });

        await Product.insertMany(
            [
                {
                    name: 'ASUS VivoBook E210MA-GJ001TS',
                    description: 'Compact and lightweight 11.6-inch laptop with Intel Celeron N4020 processor, 4GB RAM, and 128GB eMMC storage.',
                    price: 1499,
                    image: '/images/asus.jpg',
                    hoverImage: "/images/asusTop.jpg",
                    category: catMap['Laptop'],
                    stock: 5,
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Lenovo IdeaPad 3',
                    description: 'AMD Ryzen 5 processor, 8GB DDR4 RAM, 512GB SSD storage, 15.6-inch Full HD anti-glare display. Perfect for everyday work, study, and entertainment.',
                    price: 2499,
                    image: '/images/Lenovo IdeaPad 3.jpg',
                    hoverImage: "/images/Lenovo IdeaPad 3Top.jpg",
                    category: catMap['Laptop'],
                    stock: 20,
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                }, {
                    name: 'Acer Aspire 5',
                    description: 'Intel Core i5 13th Gen processor, 16GB RAM, 512GB SSD, 15.6-inch Full HD IPS display with long battery life for daily productivity.',
                    price: 3499,
                    image: '/images/Acer Aspire 5.jpg',
                    hoverImage: "/images/Acer Aspire 5Top.jpg",
                    category: catMap['Laptop'],
                    stock: 40,
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                }, {
                    name: 'ASUS VivoBook 15',
                    description: 'Intel Core i7 13th Gen processor, 16GB RAM, 512GB SSD, 15.6-inch NanoEdge Full HD display with lightweight and modern design.',
                    price: 2599,
                    image: '/images/ASUS VivoBook 15.jpg',
                    hoverImage: "/images/ASUS VivoBook 15Top.webp",
                    category: catMap['Laptop'],
                    stock: 15,
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                }, {
                    name: 'HP Pavilion 15',
                    description: 'AMD Ryzen 7 processor, 16GB RAM, 1TB SSD storage, 15.6-inch Full HD display designed for multitasking, work, and multimedia.',
                    price: 2799,
                    image: '/images/HP Pavilion 15.jpg',
                    hoverImage: "/images/HP Pavilion 15Top.jpg",
                    category: catMap['Laptop'],
                    stock: 25,
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'MacBook Pro 14',
                    description: 'Apple M2 chip, 8-core CPU, 10-core GPU, 16GB unified memory, 512GB SSD storage, 14-inch Liquid Retina XDR display.',
                    price: 1899,
                    hoverImage: "/images/macProTop.png",
                    category: catMap['Premium'],
                    stock: 7,
                    image: '/images/Macbook Pro.webp',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ThinkPad Lenovo',
                    description: 'Intel Core i5 12th Gen processor, 16GB RAM, 512GB SSD storage, 14-inch Full HD anti-glare display.',
                    price: 2199,
                    hoverImage: "/images/ThinkPadLenovoTop.png",
                    category: catMap['Business'],
                    stock: 0,
                    image: '/images/lenovo.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Dell Latitude 7440',
                    description: 'Intel Core i7 13th Gen processor, 16GB DDR5 RAM, 512GB SSD storage, 14-inch Full HD IPS display designed for business productivity.',
                    price: 1899,
                    hoverImage: "/images/DellLatitude7440Top.webp",
                    category: catMap['Business'],
                    stock: 15,
                    image: '/images/DellLatitude7440.webp',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'HP EliteBook 840 G10',
                    description: 'Intel Core i7 13th Gen processor, 16GB RAM, 512GB SSD, 14-inch Full HD anti-glare display with enterprise-grade security.',
                    price: 1999,
                    hoverImage: "/images/HP EliteBook 840 G10Top.webp",
                    category: catMap['Business'],
                    stock: 18,
                    image: '/images/HP EliteBook 840 G10.webp',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Lenovo ThinkBook 15 Gen 5',
                    description: 'Intel Core i5 13th Gen processor, 16GB RAM, 512GB SSD storage, 15.6-inch Full HD display ideal for office and professional use.',
                    price: 1499,
                    hoverImage: "/images/ThinkBook15Top.webp",
                    category: catMap['Business'],
                    stock: 22,
                    image: '/images/ThinkBook15.webp',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ASUS ExpertBook B5',
                    description: 'Intel Core i7 13th Gen processor, 16GB LPDDR5 RAM, 1TB SSD storage, 14-inch Full HD display with lightweight business design.',
                    price: 1799,
                    hoverImage: "/images/ASUS ExpertBook B5Top.jpg",
                    category: catMap['Business'],
                    stock: 20,
                    image: '/images/ASUS ExpertBook B5.webp',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Acer Swift 5',
                    description: 'Intel Core i7 12th Gen processor, 16GB LPDDR5 RAM, 1TB SSD storage, 14-inch Full HD touchscreen display.',
                    price: 799,
                    hoverImage: "/images/AcerSwitchTop.png",
                    category: catMap['Ultrabook'],
                    stock: 0,
                    image: '/images/acer.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    },

                },
                {
                    name: 'Dell XPS 13 Plus',
                    description: 'Intel Core i7 12th Gen processor, 16GB RAM, 512GB SSD, 13.4-inch InfinityEdge touchscreen.',
                    price: 1599,
                    stock: 10,
                    image: '/images/dell.webp',
                    hoverImage: "/images/delXPleft.png",
                    category: catMap['Premium'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'HP Spectre x360 14',
                    description: 'Intel Evo i7 12th Gen, 16GB RAM, 1TB SSD, 13.5-inch OLED touchscreen convertible.',
                    price: 1699,
                    hoverImage: "/images/HpLeft.png",
                    stock: 20,
                    image: '/images/hp.jpeg',
                    category: catMap['Convertible'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Dell Latitude 9330 2-in-1',
                    description: 'Intel Core i7 12th Gen processor, 16GB RAM, 512GB SSD storage, 13.3-inch QHD+ touchscreen with 360-degree convertible design.',
                    price: 1899,
                    hoverImage: "/images/Latitude9330Top.webp",
                    stock: 18,
                    image: "/images/Latitude9330.webp",
                    category: catMap['Convertible'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Acer Spin 5',
                    description: 'Intel Core i7 13th Gen processor, 16GB LPDDR5 RAM, 1TB SSD, 14-inch WQXGA touchscreen with flexible 360-degree hinge.',
                    price: 1499,
                    hoverImage: "/images/AcerSpin5Top.webp",
                    stock: 25,
                    image: "/images/AcerSpin5.jpg",
                    category: catMap['Convertible'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ASUS ZenBook Flip 14',
                    description: 'AMD Ryzen 7 processor, 16GB RAM, 1TB SSD storage, 14-inch OLED touchscreen with premium convertible design.',
                    price: 1599,
                    hoverImage: "/images/ZenBookFlip14Top.webp",
                    stock: 21,
                    image: "/images/ZenBookFlip14.webp",
                    category: catMap['Convertible'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ASUS ROG Zephyrus G14',
                    description: 'AMD Ryzen 9 6900HS, NVIDIA RTX 3060, 16GB RAM, 1TB SSD, 14-inch 120Hz QHD display.',
                    price: 1899,
                    stock: 0,
                    hoverImage: "/images/AsusRogLeft.png",
                    image: '/images/asusRog.jpeg',
                    category: catMap['Gaming'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'HP Omen 16',
                    description: 'Intel Core i7 13th Gen, NVIDIA RTX 4070 GPU, 16GB DDR5 RAM, 1TB SSD, 16.1-inch QHD 165Hz display for immersive gaming performance.',
                    price: 1899,
                    stock: 2,
                    hoverImage: "/images/HP Omen 16Top.webp",
                    image: '/images/HP Omen 16.webp',
                    category: catMap['Gaming'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Microsoft Surface Laptop 5',
                    description: '12th Gen Intel Core i5, 8GB RAM, 512GB SSD, 13.5-inch PixelSense touchscreen.',
                    price: 1299,
                    stock: 25,
                    image: '/images/surface.webp',
                    hoverImage: "/images/Surface5Left.png",
                    category: catMap['Lightweight'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Razer Blade 15 Advanced',
                    description: 'Intel Core i7 12th Gen, NVIDIA RTX 3070 Ti GPU, 16GB RAM, 1TB SSD.',
                    price: 2399,
                    stock: 0,
                    image: '/images/Razer.jpeg',
                    hoverImage: "/images/RazerLeft.png",
                    category: catMap['Gaming'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Lenovo Yoga 9i Gen 8',
                    category: catMap['2-in-1'],
                    description: 'Intel Core i7 13th Gen, 16GB RAM, 1TB SSD, 14-inch 2.8K OLED touchscreen convertible.',
                    price: 1799,
                    stock: 90,
                    image: '/images/LenovoYoga.webp',
                    hoverImage: "/images/YogaLeft.png",
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Acer Predator Helios 300',
                    description: 'Intel Core i7 12th Gen, NVIDIA RTX 3070, 16GB RAM, 1TB SSD.',
                    price: 1899,
                    stock: 80,
                    image: '/images/AcerPredator.jpeg',
                    hoverImage: "/images/PredatorLeft.png",
                    category: catMap['Gaming'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'LG Gram 17',
                    description: 'Intel Evo i7 12th Gen, 16GB RAM, 1TB SSD, 17-inch WQXGA IPS display.',
                    price: 1799,
                    category: catMap['Lightweight'],
                    hoverImage: "/images/LgLeft.png",
                    stock: 0,
                    image: '/images/LGGRAM.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'HP Envy 16',
                    description: 'Intel Core i7 12th Gen, NVIDIA RTX 3060, 16GB RAM, 1TB SSD.',
                    price: 1699,
                    category: catMap['Creator'],
                    stock: 45,
                    image: '/images/Hp ENVY.jpeg',
                    hoverImage: "/images/EnvyLeft.png",
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Dell Inspiron 14 2-in-1',
                    description: 'Intel Core i5 12th Gen, 8GB RAM, 512GB SSD, 14-inch Full HD touchscreen convertible.',
                    price: 999,
                    category: catMap['2-in-1'],
                    stock: 89,
                    hoverImage: "/images/2in1Left.png",
                    image: '/images/DellInspiron.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Lenovo IdeaPad Flex 5',
                    description: 'AMD Ryzen 5 7530U, 16GB RAM, 512GB SSD, 14-inch Full HD touchscreen convertible.',
                    price: 849,
                    stock: 34,
                    image: '/images/LenovoIdeaPad.jpg',
                    hoverImage: "/images/İdeaPadLeft.png",
                    category: catMap['Convertible'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ASUS TUF Gaming F15',
                    description: 'Intel Core i7 12th Gen, NVIDIA RTX 3050 Ti, 16GB RAM, 512GB SSD, 15.6-inch Full HD 144Hz display.',
                    price: 1299,
                    stock: 67,
                    hoverImage: "/images/TufLeft.png",
                    image: '/images/AsusTUF.jpeg',
                    category: catMap['Gaming'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Microsoft Surface Pro 9',
                    category: catMap['2-in-1'],
                    description: '12th Gen Intel Core i5, 8GB RAM, 256GB SSD, 13-inch PixelSense Flow touchscreen with detachable keyboard.',
                    price: 1199,
                    hoverImage: "/images/SurfaceLeft.png",
                    stock: 0,
                    image: '/images/SurfacePro9.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Apple MacBook Air M2',
                    description: 'Apple M2 chip with 8-core CPU and 10-core GPU, 8GB unified memory, 512GB SSD.',
                    price: 1299,
                    hoverImage: "/images/MacAirLeft.png",
                    stock: 15,
                    image: '/images/AppleMacbookAir.webp',
                    category: catMap['Ultrabook'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Samsung Galaxy Book3 Pro',
                    description: 'Intel Core i7 13th Gen processor, 16GB LPDDR5 RAM, 512GB SSD storage, 14-inch 3K AMOLED display with an ultra-thin and lightweight design.',
                    price: 1699,
                    hoverImage: "/images/GalaxyBook3ProTop.webp",
                    stock: 18,
                    image: "/images/GalaxyBook3Pro.webp",
                    category: catMap['Ultrabook'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Dell XPS 15',
                    description: 'Intel Core i7 13th Gen processor, 16GB DDR5 RAM, 1TB SSD storage, 15.6-inch 3.5K OLED InfinityEdge display with premium aluminum design.',
                    price: 2099,
                    hoverImage: "/images/XPS15Top.jpg",
                    stock: 14,
                    image: "/images/XPS15.webp",
                    category: catMap['Ultrabook'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'ASUS ZenBook S13 OLED',
                    description: 'Intel Core Ultra 7 processor, 16GB LPDDR5X RAM, 1TB SSD storage, 13.3-inch 2.8K OLED display in an exceptionally lightweight chassis.',
                    price: 1799,
                    hoverImage: "/images/ZenBookS13Top.webp",
                    stock: 20,
                    image: "/images/ZenBookS13.webp",
                    category: catMap['Ultrabook'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'MSI Creator Z16',
                    description: 'Intel Core i7 12th Gen, NVIDIA RTX 3060, 32GB RAM, 1TB SSD, 16-inch QHD+ touchscreen.',
                    price: 2399,
                    category: catMap['Creator'],
                    stock: 40,
                    hoverImage: "/images/MsiLeft.png",
                    image: '/images/MSI.jpeg',
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                },
                {
                    name: 'Huawei MateBook X Pro',
                    description: 'Intel Core i7 12th Gen, 16GB RAM, 1TB SSD, 14.2-inch 3.1K LTPS touchscreen.',
                    price: 1699,
                    stock: 30,
                    hoverImage: "/images/huaweiMateBookLeft.png",
                    image: '/images/huaweiMateBook.jpeg',
                    category: catMap['Premium'],
                    extraPrices: {
                        color: { Black: 50, White: 40 },
                        ram: { '8GB': 0, '16GB': 100, '32GB': 200 },
                        storage: { '256GB SSD': 0, '512GB SSD': 100, '1TB SSD': 200 },
                        gpu: { Integrated: 0, 'NVIDIA RTX 3050': 200, 'NVIDIA RTX 3060': 300 },
                        os: { 'Windows 11 Home': 0, 'Windows 11 Pro': 100 },
                        keyboard: { Backlit: 0, RGB: 50, Standard: 0 },
                        display: { 'Full HD': 0, QHD: 100, '4K OLED': 200 }
                    }
                }
            ])

        res.status(200).json({
            success: true,
            message: "Database seeded successfully"
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

export default router;