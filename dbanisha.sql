-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 28, 2026 at 03:18 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dbanisha`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(191) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `name`, `email`, `password`, `created_at`, `updated_at`) VALUES
(1, 'Administrator', 'admin@example.com', '$2b$10$YtbiQ/25R.dK5wvQQBjsfOTTqmFPwVHH2RuISI85PPeezC.elvcgS', '2026-02-20 12:52:25.604', '2026-02-20 12:52:25.604');

-- --------------------------------------------------------

--
-- Table structure for table `book`
--

CREATE TABLE `book` (
  `id` int(11) NOT NULL,
  `subjectId` int(11) NOT NULL,
  `publisherId` int(11) NOT NULL,
  `isbn` varchar(191) NOT NULL,
  `eisbn` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `authorName` varchar(191) NOT NULL,
  `publishYear` int(11) DEFAULT NULL,
  `binding` varchar(191) DEFAULT NULL,
  `language` varchar(191) DEFAULT NULL,
  `pages` int(11) DEFAULT NULL,
  `mrp` decimal(10,2) DEFAULT NULL,
  `discountedPrice` decimal(10,2) DEFAULT NULL,
  `about` longtext DEFAULT NULL,
  `contents` longtext DEFAULT NULL,
  `imagePath` varchar(191) DEFAULT NULL,
  `pdfPath` varchar(191) DEFAULT NULL,
  `forthcoming` tinyint(1) NOT NULL DEFAULT 0,
  `newRelease` tinyint(1) NOT NULL DEFAULT 0,
  `metaTitle` varchar(191) DEFAULT NULL,
  `metaDescription` varchar(191) DEFAULT NULL,
  `metaKeywords` varchar(191) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `book`
--

INSERT INTO `book` (`id`, `subjectId`, `publisherId`, `isbn`, `eisbn`, `title`, `authorName`, `publishYear`, `binding`, `language`, `pages`, `mrp`, `discountedPrice`, `about`, `contents`, `imagePath`, `pdfPath`, `forthcoming`, `newRelease`, `metaTitle`, `metaDescription`, `metaKeywords`, `isActive`, `createdAt`, `updatedAt`) VALUES
(1, 18, 1, '9788199609877', '9788199609877', 'Acid Soils and their Management Liming and Alternative Strategies', 'Mali, S.', 2026, 'HB', 'English', 308, 3295.00, 3295.00, NULL, '<p>Preface Chapter 1. Introduction to Acid Soils and their Global Significance Chapter 2. Causes and Processes of Soil Acidification Chapter 3. Chemical and Biological Characteristics of Acid Soils Chapter 4. Crop Responses and Tolerance Mechanisms in Acid Soils Chapter 5. Principles and Practices of Liming Chapter 6. Alternative and Complementary Approaches to Liming Chapter 7. Soil Fertility Management in Acidic Environments Chapter 8. Advances in Breeding and Biotechnology for Acid Soil Tolerance Chapter 9. Integrated Soil and Water Management under Acidic Conditions Bibliography Index</p>', 'books/images/187010f5-0b94-424d-b30c-0c680845a8e6.jpg', NULL, 0, 0, 'Acid Soils and their Management Liming and Alternative Strategies', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 12:41:07.797'),
(2, 14, 1, '9788199808232', '9788199808232', 'Advances in Protected Cultivation', 'Mahida, S.V.', 2026, 'HB', 'English', 316, 4495.00, 4495.00, NULL, 'Preface\nChapter 1. Foundations of Protected Cultivation\nChapter 2. Greenhouse Architecture and Structural Engineering\nChapter 3. Environmental Control Technologies\nChapter 4. Water, Nutrient, and Soil Management\nChapter 5. Crop Physiology and Cultivar Selection\nChapter 6. Advances in Soilless and Vertical Farming Systems\nChapter 7. Integrated Pest and Disease Management\nChapter 8. Automation, Digitization, and Smart Greenhouse Systems\nChapter 9. Economic, Policy, and Market Dimensions\nBibliography\nIndex', NULL, NULL, 0, 0, NULL, NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-27 20:25:12.000'),
(3, 7, 1, '9788199609822', '9788199609822', 'Agronomy Principles & Practices', 'Singh, S.K. & Alam, P.', 2026, 'HB', 'English', 329, 3995.00, 3995.00, NULL, '<p>Preface Chapter 1. Introduction to Agronomy Chapter 2. Soil Science and its Agronomic Significance Chapter 3. Crop Growth and Development Chapter 4. Cropping Systems and Farm Management Chapter 5. Nutrient Management in Crop Production Chapter 6. Water Management and Irrigation Practices Chapter 7. Weed, Pest, and Disease Management Chapter 8. Climate, Environment, and Crop Production Chapter 9. Advances in Agronomic Technologies Bibliography Index</p>', 'books/images/02169b66-78c3-46ce-ad3a-c977c25ebfc3.jpg', NULL, 0, 0, 'Agronomy Principles & Practices', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 12:35:53.480'),
(4, 8, 1, '9788199717367', '9788199717367', 'Animal Genetics and Breeding', 'Khan, Y. & Pushparajan', 2026, 'HB', 'English', 333, 2995.00, 2995.00, NULL, '<p>Preface Chapter 1. Introduction to Animal Genetics Chapter 2. Cellular and Molecular Basis of Inheritance Chapter 3. Population Genetics Chapter 4. Quantitative Genetics Chapter 5. Principles of Animal Breeding Chapter 6. Reproductive Biotechnology in Breeding Programs Chapter 7. Genomic Selection and Advanced Tools Chapter 8. Breeding for Disease Resistance Chapter 9. Conservation Genetics and Biodiversity Bibliography Index</p>', 'books/images/46a305f8-2398-4e83-a7d2-1c0fa92ef6a8.jpg', NULL, 0, 0, 'Animal Genetics and Breeding', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 12:35:37.442'),
(5, 14, 1, '9788199609853', '9788199609853', 'Basics of Fruit Crops', 'Tripathi, V.K.', 2026, 'HB', 'English', 323, 4995.00, 4995.00, NULL, '<p>Preface Chapter 1. Introduction to Fruit Crops Chapter 2. Environmental Requirements of Fruit Crops Chapter 3. Propagation Methods in Fruit Crops Chapter 4. Orchard Planning and Establishment Chapter 5. Growth and Development of Fruit Plants Chapter 6. Nutrient and Water Management in Fruit Crops Chapter 7. Pest and Disease Management in Fruit Orchards Chapter 8. Post-Harvest Management of Fruit Produce Chapter 9. Production Technology of Major Tropical and Subtropical Fruits Bibliography Index</p>', 'books/images/8102002c-7694-4f1e-8430-2be1ace92dd6.jpg', NULL, 0, 0, 'Basics of Fruit Crops', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 12:35:03.371'),
(6, 14, 1, '9788199808256', '9788199808256', 'Basics of Horticulture', 'Prajapati, H.A., Jalandra, A.R. & Parmar, A.B.', 2026, 'HB', 'English', 333, 4495.00, 4495.00, NULL, '<p>Preface The Authors Chapter 1. Introduction to Horticulture Chapter 2. Plant Growth and Development Chapter 3. Plant Propagation Techniques Chapter 4. Soil and Fertility Management Chapter 5. Water Management in Horticulture Chapter 6. Crop Protection in Horticulture Chapter 7. Production Technology of Fruit Crops Chapter 8. Production Technology of Vegetable Crops Bibliography Index</p>', 'books/images/7e31a407-b93d-4cbf-b91b-30a46c6898f3.jpg', NULL, 0, 0, 'Basics of Horticulture', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:43:48.461'),
(7, 7, 1, '9788199717312', '9788199717312', 'Biointensive Farming Method: Maximizing Yields on Minimal Land', 'Patel, A.P.', 2026, 'HB', 'English', 326, 3895.00, 3895.00, NULL, '<p>Preface Chapter 1. Introduction to Biointensive Farming Chapter 2. Principles of Soil Health and Fertility Management Chapter 3. Composting and Nutrient Cycling in Biointensive Systems Chapter 4. Crop Planning, Spacing, and Biodiversity Design Chapter 5. Water Use Efficiency and Irrigation Management Chapter 6. Pest, Disease, and Weed Management in Biointensive Systems Chapter 7. Energy, Labor, and Economic Considerations Chapter 8. Integration of Livestock and Farm Ecology Chapter 9. Climate Change Adaptation and Environmental Benefits Bibliography Index</p>', 'books/images/69ed97ea-ce11-4cd0-8311-016dbdb4e3c9.jpg', NULL, 0, 0, 'Biointensive Farming Method: Maximizing Yields on Minimal Land', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:43:29.704'),
(8, 11, 1, '9788199808201', '9788199808201', 'Biological Control of Plant Pests and Weeds: Using Natural Enemies', 'Dabhi, M.R., Patel, N.B., Dabhi, M.V. & Sisodiya, D.B.', 2026, 'HB', 'English', 326, 3995.00, 3995.00, NULL, '<p>Preface The Authors Chapter 1. Introduction to Biological Control Chapter 2. Ecology of Pest&ndash;Natural Enemy Interactions Chapter 3. Natural Enemies of Insect Pests Chapter 4. Biological Control of Weeds Chapter 5. Microbial Agents in Pest and Weed Control Chapter 6. Conservation and Habitat Management for Natural Enemies Chapter 7. Implementation of Biological Control in Integrated Pest Management (IPM) Chapter 8. Risk Assessment, Regulation and Biosafety Bibliography Index</p>', 'books/images/9911d148-374d-43d8-b1a7-c19ce7ff254f.jpg', NULL, 0, 0, 'Biological Control of Plant Pests and Weeds: Using Natural Enemies', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:42:55.225'),
(9, 15, 1, '9788199808225', '9788199808225', 'Biology of Crop Production', 'Chavadhari, R.M.', 2026, 'HB', 'English', 323, 4495.00, 4495.00, NULL, '<p>Preface Chapter 1. Fundamentals of Crop Biology Chapter 2. Plant Growth and Development Chapter 3. Crop Genetics and Breeding Biology Chapter 4. Soil&ndash;Plant Relationships Chapter 5. Photosynthesis, Respiration, and Transpiration Chapter 6. Plant Nutrition and Crop Productivity Chapter 7. Plant&ndash;Environment Interactions Chapter 8. Reproductive Biology and Yield Formation Chapter 9. Crop Ecology and Population Dynamics Chapter 10. Advances and Future Perspectives in Crop Biology Bibliography Index</p>', 'books/images/cc0fc163-2015-4da9-a96d-26d0248a33d2.jpg', NULL, 0, 0, 'Biology of Crop Production', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:42:38.212'),
(10, 18, 1, '9788199609860', '9788199609860', 'Chemistry of the Soil Environment: Interactions at the Molecular Level', 'Mali, S.', 2026, 'HB', 'English', 326, 3295.00, 3295.00, NULL, '<p>Preface Chapter 1. Fundamentals of Soil Chemistry Chapter 2. Soil Colloids and Surface Phenomena Chapter 3. Soil Solution Chemistry and Ion Exchange Chapter 4. Soil Organic Matter and its Chemistry Chapter 5. Redox Reactions and Electron Transfer in Soils Chapter 6. Soil Acidity, Alkalinity, and Buffering Mechanisms Chapter 7. Nutrient Dynamics and Molecular Interactions Chapter 8. Soil Contaminants and Pollutant Chemistry Chapter 9. Analytical and Spectroscopic Techniques in Soil Chemistry Chapter 10. Molecular Insights into Soil&ndash;Environment Interactions Bibliography Index</p>', 'books/images/4ad95864-e08c-4ab7-a4a9-45c71dda7594.jpg', NULL, 0, 0, 'Chemistry of the Soil Environment: Interactions at the Molecular Level', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:42:20.917'),
(11, 19, 1, '9788199717329', '9788199717329', 'Clinical Veterinary Medicine', 'Murugan, S. & Das, S.S.', 2026, 'HB', 'English', 319, 3194.00, 3194.00, NULL, '<p>Preface Chapter 1. Introduction to Clinical Veterinary Medicine Chapter 2. Diagnostic Techniques in Veterinary Medicine Chapter 3. Systemic Diseases of Animals Chapter 4. Infectious Diseases in Veterinary Medicine Chapter 5. Clinical Management of Emergency Conditions Chapter 6. Therapeutics in Veterinary Practice Chapter 7. Clinical Nutrition and Metabolic Disorders Chapter 8. Dermatology in Veterinary Medicine Bibliography Index</p>', 'books/images/cc43138b-7931-4eb5-9f65-c98d584146f6.jpg', NULL, 0, 0, 'Clinical Veterinary Medicine', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:42:03.437'),
(12, 9, 1, '9788199717398', '9788199717398', 'Dairy Plant Management', 'Rathwa, R.', 2026, 'HB', 'English', 318, 3295.00, 3295.00, NULL, '<p>Preface Chapter 1. Introduction to Dairy Plant Management Chapter 2. Milk Procurement and Quality Control Chapter 3. Dairy Plant Layout and Design Chapter 4. Milk Processing Operations Chapter 5. Production of Dairy Products Chapter 6. Maintenance and Operation of Dairy Equipment Chapter 7. Quality Assurance and Food Safety Chapter 8. Dairy Plant Management and Human Resources Chapter 9. Dairy Plant Economics and Cost Management Bibliography Index</p>', 'books/images/fcf6080d-8468-459f-b91c-464a8e726713.jpg', NULL, 0, 0, 'Dairy Plant Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:41:44.910'),
(13, 9, 1, '9788199717350', '9788199717350', 'Dairy Science and Technology: Principles of Milk Processing and Cheesemaking', 'Sukumaran, P. & Saroj, L.P.', 2026, 'HB', 'English', 317, 3295.00, 3295.00, NULL, '<p>Preface Chapter 1. Fundamentals of Dairy Science Chapter 2. Composition and Physicochemical Properties of Milk Chapter 3. Microbiology of Milk and Dairy Products Chapter 4. Principles of Milk Processing Technology Chapter 5. Milk Chemistry and Biochemical Transformations Chapter 6. Cheesemaking Science and Technology Chapter 7. Classification and Manufacture of Cheese Varieties Chapter 8. Quality Control, Safety, and Regulatory Standards Chapter 9. Dairy Plant Design and Engineering Operations Bibliography Index</p>', 'books/images/7f73ad07-d831-4046-a45f-396fe91e4525.jpg', NULL, 0, 0, 'Dairy Science and Technology: Principles of Milk Processing and Cheesemaking', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:41:29.978'),
(14, 14, 1, '9788199808218', '9788199808218', 'Diseases of Horticultural Crops Identification and Management', 'Yonzone, R., Adhikary, B. & Reza, S.', 2026, 'HB', 'English', 327, 3895.00, 3895.00, NULL, '<p>Preface Chapter 1. Introduction to Plant Pathology in Horticulture Chapter 2. Tools and Techniques for Disease Diagnosis Chapter 3. Diseases of Fruit Crops Chapter 4. Diseases of Vegetable Crops Chapter 5. Diseases of Ornamental and Floricultural Crops Chapter 6. Diseases of Plantation and Spice Crops Chapter 7. Diseases of Medicinal and Aromatic Plants Chapter 8. Integrated Disease Management (IDM) Chapter 9. Emerging and Re-emerging Plant Diseases Bibliography Index</p>', 'books/images/6b10c6b5-e90b-48ea-9ee2-f4ab18393d08.jpg', NULL, 0, 0, 'Diseases of Horticultural Crops Identification and Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:41:12.673'),
(15, 10, 1, '9788199717305', '9788199717305', 'Farm Management Handbook: Planning and Analysis for Agricultural Enterprises', 'Bansal, R.', 2026, 'HB', 'English', 327, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to Farm Management Chapter 2. Farm Planning and Decision-Making Chapter 3. Farm Records and Accounting Systems Chapter 4. Farm Budgeting Techniques Chapter 5. Farm Resource Management Chapter 6. Production Economics and Cost Analysis Chapter 7. Risk and Uncertainty Management Chapter 8. Farm Financial Management Bibliography Index</p>', 'books/images/128e7814-ec67-46a2-93f7-fb228120cda4.jpg', NULL, 0, 0, 'Farm Management Handbook: Planning and Analysis for Agricultural Enterprises', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:39:16.415'),
(16, 12, 1, '9788199717336', '9788199717336', 'Fisheries Biology and Management of Commercial Species', 'Borichangar, R.V. & Patel, M.R.', 2026, 'HB', 'English', 329, 3495.00, 3495.00, NULL, '<p>Preface The Authors Chapter 1. Introduction to Fisheries Biology Chapter 2. Fish Ecology and Habitat Dynamics Chapter 3. Fish Reproduction and Life History Strategies Chapter 4. Fish Growth, Ageing, and Population Dynamics Chapter 5. Feeding Ecology and Bioenergetics of Fish Chapter 6. Assessment of Fishery Resources Chapter 7. Management of Commercial Fisheries Chapter 8. Aquaculture and Enhancement of Commercial Species Chapter 9. Conservation and Sustainability in Fisheries Chapter 10. Advances and Future Trends in Fisheries Science Bibliography Index</p>', 'books/images/981bcd85-32c0-4272-b7ad-cd74c10b2c56.jpg', NULL, 0, 0, 'Fisheries Biology and Management of Commercial Species', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:38:23.853'),
(17, 14, 1, '9788199783737', '9788199783737', 'Flower Crops: Cultivation and Management', 'Parmar, A.B.', 2026, 'HB', 'English', 317, 3995.00, 3995.00, NULL, '<p>Preface Chapter 1. Introduction to Floriculture Chapter 2. Environmental Requirements for Flower Crops Chapter 3. Propagation Techniques in Flower Crops Chapter 4. Cultivation Practices for Annual and Perennial Flowers Chapter 5. Cultivation and Management of Major Cut Flowers Chapter 6. Cultivation and Management of Loose Flowers Chapter 7. Post-Harvest Management of Flower Crops Chapter 8. Pest and Disease Management in Flower Crops Bibliography Index</p>', 'books/images/e54a710a-2d16-4712-87a1-caf4de783407.jpg', NULL, 0, 0, 'Flower Crops: Cultivation and Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:18:20.091'),
(18, 14, 1, '9788199783744', '9788199783744', 'Flower Farmer: An Organic Grower’s Guide to Raising and Selling Cut Flowers', 'Parmar, A.B. & Prajapati, H.A.', 2026, 'HB', 'English', 327, 3495.00, 3495.00, NULL, '<p>Preface The Authors Chapter 1. Introduction to Organic Cut Flower Farming Chapter 2. Farm Design, Land Selection, and Infrastructure Chapter 3. Soil Health and Nutrient Management Chapter 4. Propagation and Planting Techniques Chapter 5. Irrigation, Weed, and Pest Management Chapter 6. Flower Crop Production and Seasonal Planning Chapter 7. Harvesting, Handling, and Postharvest Care Chapter 8. Farm Business Management and Record Keeping Chapter 9. Marketing, Sales, and Customer Relations Chapter 10. Innovations and Future Directions in Organic Flower Farming Bibliography Index</p>', 'books/images/adfc6e03-56f3-409b-99f7-e8c1dac65545.jpg', NULL, 0, 0, 'Flower Farmer: An Organic Grower’s Guide to Raising and Selling Cut Flowers', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:18:00.700'),
(19, 13, 1, '9788199783720', '9788199783720', 'Food Processing Handbook: Technologies and Applications for Farm Products', 'Sharma, A.K.', 2026, 'HB', 'English', 325, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to Food Processing Chapter 2. Primary Processing of Farm Products Chapter 3. Thermal Processing Technologies Chapter 4. Non-Thermal and Emerging Processing Techniques Chapter 5. Processing of Fruits and Vegetables Chapter 6. Processing of Grains, Pulses, and Oilseeds Chapter 7. Processing of Milk, Meat, and Fish Products Chapter 8. Packaging Technologies for Processed Foods Bibliography Index</p>', 'books/images/bb554b15-f98c-4211-98d2-02f7cac479db.jpg', NULL, 0, 0, 'Food Processing Handbook: Technologies and Applications for Farm Products', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:17:37.306'),
(20, 14, 1, '9788199609808', '9788199609808', 'Fundamentals of Ornamental Horticulture and Landscape Gardening', 'Tripathi, V.K. & Trivedi, H.', 2026, 'HB', 'English', 325, 4895.00, 4895.00, NULL, '<p>Preface Chapter 1. Introduction to Ornamental Horticulture Chapter 2. Plant Materials in Ornamental Horticulture Chapter 3. Principles and Elements of Landscape Gardening Chapter 4. Garden Styles and Themes Chapter 5. Establishment and Maintenance of Lawns Chapter 6. Nursery Practices for Ornamental Plants Chapter 7. Landscaping for Specific Areas Chapter 8. Indoor and Outdoor Gardening Techniques Chapter 9. Pests, Diseases, and Disorders in Ornamental Plants Bibliography Index</p>', 'books/images/1ed8021e-6714-4f8f-9a91-03a7b1b479b7.jpg', NULL, 0, 0, 'Fundamentals of Ornamental Horticulture and Landscape Gardening', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:17:15.612'),
(21, 16, 1, '9788199808287', '9788199808287', 'Fungal Pathogens of Crops Biology and Integrated Management', 'Yonzone, R., Mahato, S. & Barai, D.', 2026, 'HB', 'English', 329, 4195.00, 4195.00, NULL, '<p>Preface Chapter 1. Introduction to Fungal Plant Pathogens Chapter 2. Biology and Physiology of Fungal Pathogens Chapter 3. Major Fungal Pathogens of Field Crops Chapter 4. Fungal Pathogens of Horticultural Crops Chapter 5. Disease Epidemiology and Diagnostic Techniques Chapter 6. Chemical Control and Fungicide Management Chapter 7. Biological Control of Fungal Pathogens Chapter 8. Host Resistance and Plant Breeding Approaches Chapter 9. Integrated Disease Management (IDM) Strategies Bibliography Index</p>', 'books/images/125a9ab7-e371-43a8-b0a5-01ded50c3479.jpg', NULL, 0, 0, 'Fungal Pathogens of Crops Biology and Integrated Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:16:47.396'),
(22, 17, 1, '9788199808270', '9788199808270', 'Handbook of Poultry Science and Technology', 'Ansari, Z.U. & Mahto, P.C.', 2026, 'HB', 'English', 311, 3295.00, 3295.00, NULL, '<p>Preface Chapter 1. Introduction to Poultry Processing Chapter 2. Pre-Slaughter Handling and Transportation Chapter 3. Slaughtering Operations Chapter 4. Scalding and Defeathering Chapter 5. Evisceration and Carcass Preparation Chapter 6. Chilling and Cold-Chain Management Chapter 7. Portioning and Deboning Chapter 8. Sanitation, Hygiene, and Microbial Safety Bibliography Index</p>', 'books/images/61853d1d-fe09-45a0-9510-a392b5a38a1a.jpg', NULL, 0, 0, 'Handbook of Poultry Science and Technology', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:15:57.958'),
(23, 11, 1, '9788199609839', '9788199609839', 'Integrated Pest Management Principles and Practice', 'Kumar, B.', 2026, 'HB', 'English', 329, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to Integrated Pest Management Chapter 2. Pest Surveillance and Monitoring Techniques Chapter 3. Cultural and Mechanical Control Methods Chapter 4. Biological Control in IPM Chapter 5. Botanical Pesticides and Bio-Rational Approaches Chapter 6. Chemical Control within IPM Framework Chapter 7. Pest Resistance Management Chapter 8. IPM in Major Field Crops Chapter 9. IPM in Stored Products and Postharvest Systems Chapter 10. Implementation, Evaluation and Policy Support Bibliography Index</p>', 'books/images/5df7fc88-7cf2-4505-ad61-588f5f327a73.jpg', NULL, 1, 0, 'Integrated Pest Management Principles and Practice', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 13:11:41.708'),
(24, 7, 1, '9788199783775', '9788199783775', 'Introduction to Agrometeorology and Climate Change', 'Kumar, A., Kumar, S.B. & Kumar, S.', 2026, 'HB', 'English', 340, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Fundamentals of Agrometeorology Chapter 2. Solar Radiation and Energy Balance Chapter 3. Temperature and Crop Growth Chapter 4. Atmospheric Moisture and Precipitation Chapter 5. Wind, Atmospheric Circulation, and Crop Response Chapter 6. Agrometeorological Services and Applications Chapter 7. Climate Change: Science and Evidence Chapter 8. Climate Change Impacts on Agriculture Chapter 9. Adaptation and Mitigation Strategies Bibliography Index</p>', 'books/images/31fdef9a-488e-4eaf-838f-54b8454987be.jpg', NULL, 1, 0, 'Introduction to Agrometeorology and Climate Change', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:14:47.046'),
(25, 7, 1, '9788199783799', '9788199783799', 'Mineral Nutrition of Higher Plants: Mechanisms of Uptake and Transport', 'Kumar, A., Kumar, M. & Ranjan, R.', 2026, 'HB', 'English', 330, 2995.00, 2995.00, NULL, '<p>Preface Chapter 1. Introduction to Mineral Nutrition Chapter 2. Soil as a Source of Plant Nutrients Chapter 3. Root Architecture and Nutrient Acquisition Chapter 4. Mechanisms of Nutrient Uptake Chapter 5. Long-Distance Transport of Minerals Chapter 6. Physiological Functions of Essential Nutrients Chapter 7. Nutrient Deficiencies, Toxicities, and Diagnosis Chapter 8. Molecular and Genetic Basis of Mineral Nutrition Chapter 9. Interactions of Mineral Nutrition with Environmental Factors Chapter 10. Improving Nutrient Use Efficiency in Crops Bibliography Index</p>', 'books/images/add0b323-369f-4b3c-b680-950f44d6d0c8.jpg', NULL, 1, 0, 'Mineral Nutrition of Higher Plants: Mechanisms of Uptake and Transport', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:14:21.521'),
(26, 7, 1, '9788199808249', '9788199808249', 'Modeling of Crop Growth and Yield: Computer Simulations for Management', 'Kumar, S.B., Ashok, S.M. & Kumari, K.', 2026, 'HB', 'English', 315, 4495.00, 4495.00, NULL, '<p>Preface Chapter 1. Introduction to Crop Growth Modeling Chapter 2. Principles of Plant Growth and Development Chapter 3. Environmental Inputs and Data Requirements Chapter 4. Modeling Soil&ndash;Plant&ndash;Atmosphere Interactions Chapter 5. Biomass Accumulation and Yield Formation Models Chapter 6. Crop Simulation Models and Frameworks Chapter 7. Calibration, Validation, and Uncertainty Analysis Chapter 8. Crop Management Applications of Simulation Models Chapter 9. Climate Change Impact Assessment Using Crop Models Chapter 10. Advances in Crop Modeling and Future Directions Bibliography Index</p>', 'books/images/dc37c891-3fab-4ac4-b458-eac9dd19029f.jpg', NULL, 1, 0, 'Modeling of Crop Growth and Yield: Computer Simulations for Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:14:01.031'),
(27, 13, 1, '9788199609846', '9788199609846', 'Nutraceuticals and Functional Foods: Science and Applications', 'Jain, R.', 2026, 'HB', 'English', 323, 2895.00, 2895.00, NULL, '<p>Preface Chapter 1. CIntroduction to Nutraceuticals and Functional Foods Chapter 2. Bioactive Compounds in Functional Foods Chapter 3. Mechanisms of Action of Nutraceuticals Chapter 4. Functional Foods in Disease Prevention Chapter 5. Development and Formulation of Functional Foods Chapter 6. Nutraceuticals in Personalized Nutrition Chapter 7. Safety, Toxicity and Regulatory Considerations Chapter 8. Functional Foods for Special Populations Chapter 9. Market Trends and Industrial Applications Chapter 10. Future Directions in Nutraceutical Research Bibliography Index</p>', 'books/images/0d3a63d3-c41f-4ea2-9df2-b91b8fc167fb.jpg', NULL, 1, 0, 'Nutraceuticals and Functional Foods: Science and Applications', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:13:28.719'),
(28, 7, 1, '9788199609815', '9788199609815', 'Organic Farming: Practices, Certificate and Climate Smart Agriculture', 'Singh, S.K.', 2026, 'HB', 'English', 321, 3995.00, 3995.00, NULL, '<p>Preface Chapter 1. Foundations of Organic Farming Chapter 2. Soil Health and Organic Nutrient Management Chapter 3. Organic Crop Production Systems Chapter 4. Pest, Disease, and Weed Management Chapter 5. Livestock Integration in Organic Farming Chapter 6. Water Management and Irrigation Techniques Chapter 7. Organic Farm Certification and Regulation Chapter 8. Organic Farm Economics and Enterprise Development Chapter 9. Climate-Smart Approaches in Organic Farming Chapter 10. Innovations, Research, and Future Trends Bibliography Index</p>', 'books/images/a8e060ff-9375-4c21-9fc8-804c19afbe90.jpg', NULL, 1, 0, 'Organic Farming: Practices, Certificate and Climate Smart Agriculture', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:16:20.701'),
(29, 14, 1, '9788199808263', '9788199808263', 'Organic Pest and Disease Management: A Holistic Approach', 'Devi, M.S & Yonzone, R.', 2026, 'HB', 'English', 320, 3895.00, 3895.00, NULL, '<p>Preface Chapter 1. Foundations of Organic Pest and Disease Management Chapter 2. Soil Health and its Role in Pest Resistance Chapter 3. Cultural and Preventive Control Methods Chapter 4. Botanical and Biological Control Agents Chapter 5. Microbial and Biochemical Pest Management Tools Chapter 6. Monitoring, Surveillance, and Decision-Making Chapter 7. Integrated Organic Pest Management (IOPM) Strategies Chapter 8. Organic-Approved Pesticides and their Safe Use Chapter 9. Post-Harvest Pest and Disease Control Chapter 10. Future Trends and Innovations in Organic Pest Management Bibliography Index</p>', 'books/images/0c9b0eae-d490-4fef-95ff-dee74e7e5719.jpg', NULL, 1, 0, 'Organic Pest and Disease Management: A Holistic Approach', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:16:26.469'),
(30, 7, 1, '9788199783706', '9788199783706', 'Organic Spices', 'Kumar, A., Ranjan, R. & Kumar, S.M.', 2026, 'HB', 'English', 321, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to Organic Spice Production Chapter 2. Soil and Nutrient Management in Organic Spice Farming Chapter 3. Organic Seed and Planting Material Production Chapter 4. Cultivation Practices for Major Organic Spices Chapter 5. Water, Weed, and Pest Management Chapter 6. Harvesting and Post-Harvest Handling of Organic Spices Chapter 7. Certification and Regulatory Framework Chapter 8. Marketing and Trade of Organic Spices Chapter 9. Sustainability, Climate Change, and Organic Spice Systems Chapter 10. Innovations and Future Prospects in Organic Spices Bibliography Index</p>', 'books/images/05edd1ac-0ceb-4857-ab4f-1ca6dca9ae17.jpg', NULL, 0, 1, 'Organic Spices', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:12:36.475'),
(31, 11, 1, '9788199609891', '9788199609891', 'Pests of Stored Grains and their Management', 'Kumar, B.', 2026, 'HB', 'English', 321, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to Stored Grain Pest Management Chapter 2. Major Insect Pests of Stored Grains Chapter 3. Mites, Rodents, Birds and Microbial Pests Chapter 4. Grain Storage Structures and Technologies Chapter 5. Pre-Storage Management Practices Chapter 6. Chemical Control of Storage Pests Chapter 7. Non-Chemical and Eco-Friendly Management Chapter 8. Pest Monitoring, Detection and Decision-Making Chapter 9. Post-Harvest Handling and Integrated Management Chapter 10. Advances, Policies and Future Directions Bibliography Index</p>', 'books/images/cc637ab3-c518-4191-8f15-4fd4d3d09fcd.jpg', NULL, 0, 1, 'Pests of Stored Grains and their Management', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:12:22.565'),
(32, 13, 1, '9788199609884', '9788199609884', 'Physical Chemistry of Foods', 'Jain, R.', 2026, 'HB', 'English', 315, 3495.00, 3495.00, NULL, '<p>Preface Chapter 1. Introduction to the Physical Chemistry of Foods Chapter 2. Water in Food Systems Chapter 3. Carbohydrates and Their Functional Properties Chapter 4. Proteins and Their Structural Transformations Chapter 5. Lipids and Their Physical Behavior Chapter 6. Food Colloids and Dispersed Systems Chapter 7. Thermal Properties and Reaction Kinetics Chapter 8. Rheology and Texture of Foods Chapter 9. Phase Behavior and Stability of Food Systems Bibliography Index</p>', 'books/images/e695e007-7521-4d52-be83-5f171bcce601.jpg', NULL, 0, 1, 'Physical Chemistry of Foods', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:12:06.209'),
(33, 14, 1, '9788199808294', '9788199808294', 'Postharvest Management and Processing of Fruits and Vegetables', 'Kumar, S.M., Kumari, M. & Kumar, A.', 2026, 'HB', 'English', 315, 3395.00, 3395.00, NULL, '<p>Preface Chapter 1. Introduction to Postharvest Biology Chapter 2. Harvesting and Handling Practices Chapter 3. Storage Technologies for Fruits and Vegetables Chapter 4. Packaging and Postharvest Treatments Chapter 5. Postharvest Diseases and Pest Management Chapter 6. Processing Technologies for Fruits Chapter 7. Processing Technologies for Vegetables Chapter 8. Equipment and Machinery in Postharvest Processing Chapter 9. Quality Evaluation and Safety Standards Bibliography Index</p>', 'books/images/78560e3b-e6e4-4e93-b4a5-b49b78b6db71.jpg', NULL, 0, 1, 'Postharvest Management and Processing of Fruits and Vegetables', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:11:53.996'),
(34, 7, 1, '9788199783751', '9788199783751', 'Principles of Agronomy', 'Mor, V.B. & Raval, C.H.', 2026, 'HB', 'English', 328, 2995.00, 2995.00, NULL, '<p>Preface Chapter 1. Introduction to Agronomy Chapter 2. Soil as a Fundamental Resource Chapter 3. Crop Growth and Development Chapter 4. Climate and Crop Production Chapter 5. Tillage and Land Preparation Chapter 6. Crop Nutrition and Fertilizers Chapter 7. Irrigation and Water Management Chapter 8. Weed Management Principles Chapter 9. Cropping Systems and Farm Management Chapter 10. Sustainable and Modern Agronomic Practices Bibliography Index</p>', 'books/images/04d953f8-e840-40c2-ad1b-53bd9a581ff0.jpg', NULL, 0, 1, 'Principles of Agronomy', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:11:41.105'),
(35, 14, 1, '9788199783782', '9788199783782', 'Propagation of Horticultural Crops', 'Parmar, A.B.', 2026, 'HB', 'English', 319, 2995.00, 2995.00, NULL, '<p>Preface Chapter 1. Introduction to Plant Propagation Chapter 2. Seed Propagation Techniques Chapter 3. Vegetative Propagation: Cuttings Chapter 4. Vegetative Propagation: Layering Methods Chapter 5. Grafting and Budding Techniques Chapter 6. Micropropagation and Tissue Culture Chapter 7. Propagation Structures and Environmental Control Chapter 8. Propagation of Fruit Crops Chapter 9. Propagation of Vegetable and Flower Crops Chapter 10. Advances, Challenges, and Future Trends in Propagation Bibliography Index</p>', 'books/images/0ba546a0-ecf2-48bc-b39e-ec904f6878f3.jpg', NULL, 0, 1, 'Propagation of Horticultural Crops', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:11:26.997'),
(36, 18, 1, '9788199783768', '9788199783768', 'Techniques of Soil, Plant, Water, Fertilizer and Manure Analysis (PB)', 'Jha, A.K. & Simran', 2026, 'PB', 'English', 336, 1250.00, 1250.00, NULL, '<p>Preface Chapter 1. Fundamentals of Analytical Techniques Chapter 2. Soil Sampling and Preparation Chapter 3. Soil Chemical Analysis Chapter 4. Soil Physical and Biological Analysis Chapter 5. Plant Sampling and Nutrient Analysis Chapter 6. Water Quality Analysis for Agriculture Chapter 7. Fertilizer Analysis Chapter 8. Manure and Compost Analysis Chapter 9. Data Interpretation and Reporting Chapter 10. Advanced Tools and Future Trends in Analysis Bibliography Index</p>', 'books/images/fb4eeecf-1399-480f-832d-e105bdab0f1b.jpg', NULL, 0, 1, 'Techniques of Soil, Plant, Water, Fertilizer and Manure Analysis (PB)', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:11:13.908'),
(37, 19, 1, '9788199783713', '9788199783713', 'Veterinary Hematology: A Diagnostic Guide', 'Guleria, N.A. & Das, S.S.', 2026, 'HB', 'English', 324, 2595.00, 2595.00, NULL, '<p>Preface Chapter 1. Introduction to Veterinary Hematology Chapter 2. Red Blood Cells and Anemias Chapter 3. White Blood Cells and Leukocyte Disorders Chapter 4. Platelets and Coagulation Disorders Chapter 5. Blood Biochemistry and Integrated Diagnostics Chapter 6. Bone Marrow Evaluation Chapter 7. Hematologic Infections and Parasitic Disorders Chapter 8. Diagnostic Techniques and Laboratory Methods Chapter 9. Species-Specific Hematology Chapter 10. Clinical Applications and Case Studies Bibliography Index</p>', 'books/images/b642e211-fcdc-4f5b-a1ed-fc922db7f5c8.jpg', NULL, 0, 1, 'Veterinary Hematology: A Diagnostic Guide', NULL, NULL, 1, '2026-02-27 20:25:12.000', '2026-02-28 08:07:26.772');

-- --------------------------------------------------------

--
-- Table structure for table `distributor`
--

CREATE TABLE `distributor` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `address` longtext DEFAULT NULL,
  `email` varchar(191) NOT NULL,
  `phone` varchar(191) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `distributor`
--

INSERT INTO `distributor` (`id`, `name`, `address`, `email`, `phone`, `isActive`, `createdAt`, `updatedAt`) VALUES
(1, 'Testing company 001', 'Rohini\r\nDelhi', 'testing@111testingonly.com', NULL, 1, '2026-02-26 11:19:26.946', '2026-02-26 11:22:09.273');

-- --------------------------------------------------------

--
-- Table structure for table `homeslider`
--

CREATE TABLE `homeslider` (
  `id` int(11) NOT NULL,
  `imagePath` varchar(191) NOT NULL,
  `sortOrder` int(11) NOT NULL DEFAULT 0,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `homeslider`
--

INSERT INTO `homeslider` (`id`, `imagePath`, `sortOrder`, `isActive`, `createdAt`, `updatedAt`) VALUES
(2, 'storage/home-slider/slider-1772096518698-ff1a81ae9134d.jpg', 1, 1, '2026-02-26 09:01:58.719', '2026-02-26 11:25:59.488'),
(3, 'storage/home-slider/slider-1772097956878-f76629c9823bc.jpg', 2, 1, '2026-02-26 09:25:56.918', '2026-02-26 11:25:59.488');

-- --------------------------------------------------------

--
-- Table structure for table `page`
--

CREATE TABLE `page` (
  `id` int(11) NOT NULL,
  `key` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `contents` longtext DEFAULT NULL,
  `metaTitle` varchar(191) DEFAULT NULL,
  `metaDescription` longtext DEFAULT NULL,
  `metaKeywords` longtext DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `page`
--

INSERT INTO `page` (`id`, `key`, `name`, `title`, `contents`, `metaTitle`, `metaDescription`, `metaKeywords`, `isActive`, `createdAt`, `updatedAt`) VALUES
(1, 'home', 'Home', 'Welcome to Anisha Publications', '<p><strong>Anisha Publications</strong>&nbsp;is a Delhi-based publishing and book distribution company with over&nbsp;<strong>25 years of distinguished experience</strong>&nbsp;in scientific and academic publications. Since our inception, we have been dedicated to supporting universities, academic institutions, researchers, and students by providing reliable, accurate, and high-quality educational content.</p>\r\n<p>With a strong foundation built on integrity, expertise, and commitment to academic excellence, Anisha Publications has established itself as a trusted name in scientific publishing and book dealing. Our deep understanding of academic standards and evolving educational needs allows us to deliver publications that are both relevant and authoritative.</p>', 'Welcome to Anisha Publications', 'Welcome to Anisha Publications', 'Welcome to Anisha Publications', 1, '2026-02-26 10:59:58.560', '2026-02-27 13:29:20.420'),
(2, 'about', 'About Us', 'About Us', '<p><strong>Anisha Publications</strong>&nbsp;is a Delhi-based publishing and book distribution company with over&nbsp;<strong>25 years of distinguished experience</strong>&nbsp;in scientific and academic publications. Since our inception, we have been dedicated to supporting universities, academic institutions, researchers, and students by providing reliable, accurate, and high-quality educational content.</p>\r\n<p>With a strong foundation built on integrity, expertise, and commitment to academic excellence, Anisha Publications has established itself as a trusted name in scientific publishing and book dealing. Our deep understanding of academic standards and evolving educational needs allows us to deliver publications that are both relevant and authoritative.</p>\r\n<p>We take immense pride in working with a network of&nbsp;<strong>highly qualified, experienced, and authentic writers, subject experts, and academicians</strong>&nbsp;who bring depth, precision, and credibility to every publication. Each manuscript undergoes a careful editorial and review process to ensure&nbsp;<strong>accuracy, originality, clarity, and academic integrity</strong>, meeting the highest standards expected by universities and professional institutions.</p>\r\n<p>Our specialization lies in publishing&nbsp;<strong>scientific, technical, and academic books</strong>&nbsp;that serve as valuable resources for undergraduate, postgraduate, and professional studies. Over the past two and a half decades, we have built strong and lasting relationships with universities, faculty members, booksellers, and distributors across India.</p>\r\n<p>At Anisha Publications, authenticity is at the core of everything we do. We are committed to delivering&nbsp;<strong>genuine content, reliable publications, and professionally produced books</strong>&nbsp;that contribute meaningfully to education and research.</p>\r\n<p>Our mission is to continue empowering academic communities by providing&nbsp;<strong>trusted knowledge resources</strong>, fostering learning, and upholding the highest standards of publishing excellence.</p>', 'About Us', 'about us meta description', 'about us meta keyword', 1, '2026-02-26 10:59:58.610', '2026-02-27 13:28:54.332'),
(3, 'books', 'Books', 'Our Books', '', 'Books', NULL, NULL, 1, '2026-02-26 10:59:58.613', '2026-02-28 07:06:28.739'),
(4, 'distributors', 'Distributors', 'Distributors', '', 'Distributors', '', '', 1, '2026-02-26 10:59:58.616', '2026-02-26 10:59:58.616'),
(5, 'terms', 'Terms & Conditions', 'Terms & Conditions', '<h3>Contents Posted on Site</h3>\r\n<p>Any content posted by the visitor/user on the website will become the property of Anisha Publications throughout the universe. You agree that any Content you post may be used by Anisha Publications, consistent with our Privacy Policy and Rules of Conduct on Site as mentioned herein, and you are not entitled to any payment or other compensation for such use.</p>\r\n<h3>Rules of Conduct On Site</h3>\r\n<p>You may not post, distribute, or reproduce in any way any copyrighted material, trademarks, or other proprietary information without obtaining the prior written consent of the owner of such proprietary rights. Anisha Publications may review, edit, reject, refuse to post and/or delete any Content that in the sole judgment of Anisha Publications violate these Terms of Use or which might be offensive, illegal, or that might violate the rights, harm, or threaten the safety of another person.</p>\r\n<p>You must use the Sites in a manner consistent with any and all applicable laws and regulations. Illegal and/or unauthorized uses of the Sites, including without limitation, collecting usernames and/or email addresses of registered members by electronic or other means for the purpose of sending unsolicited email and unauthorized framing of or linking to the Sites, are not permitted. This includes the unauthorized interception of the data stream coming from or going into the Sites, as well as attempting to gain unauthorized access to the Sites or exceeding your authorized access.</p>\r\n<p>You may not engage in advertising to, or solicitation of, other users through the Sites to buy or sell any products or services, including, but not limited to, products or services related to the Sites. You may not transmit any chain letters or unsolicited commercial or junk email to other users via the Sites. It is also a violation of these Terms of Use to use any information obtained from the Sites in order to harass, abuse, or harm another person, or in order to contact, advertise to, solicit, or sell to another person outside of the Sites without their prior explicit consent.</p>\r\n<p>You understand that Anisha Publications has the right at all times to disclose any information (including the identity of the persons providing information or materials on the Sites) as necessary to satisfy any law, regulation or valid governmental request. This may include, without limitation, disclosure of the information in connection with investigation of alleged illegal activity or solicitation of illegal activity or in response to a lawful court order or subpoena. In addition, we can (and you hereby expressly authorize us to) disclose any information about you to law enforcement or other government officials, as we, in our sole discretion, believe necessary or appropriate in connection with the investigation and/or resolution of possible crimes, especially those that may involve personal injury.</p>\r\n<h3>Links</h3>\r\n<p>This site may contain links to other web sites or you may be linked through other web sites (\"Linked Sites\"). The Linked Sites are for your convenience only and you access them at your own risk. We are not responsible for the content of the Linked Sites, whether or not Anisha Publications is affiliated with sponsors of the sites.</p>\r\n<h3>MANDATORY DECLARATION - COMPUTERS</h3>\r\n<p>You hereby declare that you have provided all necessary Legal Details for the shipment of the product to the destination specified by you in the Order.</p>\r\n<p>You further declare that the Product will be acquired for personal use of the Consignee and/or Buyer. The Product will not be sold, resold, bartered or in any way disposed for profit.</p>\r\n<h3>Applicable Law</h3>\r\n<p>This Agreement shall be governed by and interpreted and construed in accordance with the laws of India.</p>\r\n<h3>Trademark, Copyright and Restriction</h3>\r\n<p>This site is controlled and operated by Anisha Publications. All material on this site, including images, illustrations, audio clips, and video clips, are protected by copyrights, trademarks, and other intellectual property rights that are owned and controlled by us or by other parties that have licensed their material to us. Material on Anisha Publications web site owned, operated, licensed or controlled by us is solely for your personal, non-commercial use. You must not copy, reproduce, republish, upload, post, transmit or distribute such material in any way, including by e-mail or other electronic means and whether directly or indirectly and you must not assist any other person to do so. Without the prior written consent of the owner, modification of the materials, use of the materials on any other web site or networked computer environment or use of the materials for any purpose other than personal, non-commercial use is a violation of the copyrights, trademarks and other proprietary rights, and is prohibited. Any use for which you receive any remuneration, whether in money or otherwise, is a commercial use for the purposes of this clause.</p>\r\n<h3>Your Account</h3>\r\n<p>You agree that any use on the site is at your own risk and Anisha Publications is not responsible for it. You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.</p>\r\n<h3>Risk of loss</h3>\r\n<p>All items purchased from Anisha Publications are made pursuant to a shipment contract. This means that the risk of loss and title for such items pass to you upon our delivery to the carrier.</p>\r\n<h3>Product Description</h3>\r\n<p>Anisha Publications tries to be as accurate as possible. However, Anisha Publications does not warrant that product description or other content of this site is accurate, complete, reliable, current, or error-free.</p>\r\n<h3>Cancellation of order</h3>\r\n<p>Anisha Publications reserves the right to cancel any order without any explanation for doing so, under situation where Anisha Publications is not able to meet the requirement of the order placed or order so placed/cancelled does not comply with the Anisha Publications policy or for any other reason. However, Anisha Publications will ensure that any communication of cancellation of an order, so cancelled, is intimated within appropriate time to the concerned person and any applicable refund will be made in reasonable time.</p>\r\n<h3>Limitation of liability</h3>\r\n<p>You expressly understand and agree that we shall not be liable for any direct, indirect, special, indicental, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data or other intangible loss (even if we have been advised of the possibility of such damages), resulting from or arising out of (i) the use of or the inability to use the service, (ii) the cost to obtain substitute services resulting from any transaction entered into on through the service, (iii) unauthorized access to or alteration of your data transmissions, (iv) statements or conduct of any third party on the service, or (v) any other matter relating to the service.</p>', 'Terms & Conditions', NULL, NULL, 1, '2026-02-26 10:59:58.619', '2026-02-28 11:24:15.177'),
(6, 'privacy', 'Privacy Policy', 'Privacy Policy', '<p>Anisha Publications and its affiliates respect your privacy. This Privacy Policy provides succinctly the manner your data is collected and used by SP. You are advised to please read the Privacy Policy carefully. By accessing the services provided by SP you agree to the collection and use of your data by SP in the manner provided in this Privacy Policy.</p>\r\n<p><strong>We want you to</strong></p>\r\n<ul class=\"list-disc\">\r\n<li>Feel comfortable using our desktop websites and mobile sites.</li>\r\n<li>Feel secure submitting information to us.</li>\r\n<li>Contact us with your questions or concerns about privacy on this site.</li>\r\n<li>Know that by using our sites/interface you are consenting to the collection of certain data.</li>\r\n</ul>\r\n<h4>What information is, or may be, collected from you?</h4>\r\n<p>We will automatically receive and collect certain anonymous information in standard usage logs through our Web server, including computer-identification information obtained from \"cookies,\" sent to your browser from a web server cookie stored on your hard drive an IP address, assigned to the computer which you use the domain server through which you access our service the type of computer you\'re using the type of web browser you\'re using.</p>\r\n<p>We may collect the following personally identifiable information about you and not limited to on our website and mobile sites:</p>\r\n<p>We may also collect the following information:</p>\r\n<ul class=\"list-disc\">\r\n<li>Name including first and last name.</li>\r\n<li>Primary email address.</li>\r\n<li>Alternate email address.</li>\r\n<li>Mobile phone number and contact details.</li>\r\n<li>ZIP/Postal code.</li>\r\n<li>Financial information (like account or credit card numbers); and</li>\r\n<li>Opinions of features on our websites.</li>\r\n<li>Other information as per our registration process.</li>\r\n<li>About the pages you visit/access.</li>\r\n<li>The links you click on our site.</li>\r\n<li>The number of times you access the page.</li>\r\n<li>The number of times you have shopped on our website or mobile site. You can terminate your account at any time. However, your information may remain stored in archive on our servers even after the deletion or the termination of your account.</li>\r\n</ul>\r\n<h4>Who collects the information?</h4>\r\n<p>We will collect anonymous traffic information from you when you visit our site. We will collect personally identifiable information about you only as part of a voluntary registration process, on-line survey, or contest or any combination thereof. Our advertisers may collect anonymous traffic information from their own assigned cookies to your browser. The sites/applications contain links to other Web sites/applications. We are not responsible for the privacy practices of such Websites/applications which we do not own, manage or control.</p>\r\n<h4>How is the information used?</h4>\r\n<p>We use your personal information to:</p>\r\n<p>Help diagnose problems with our server</p>\r\n<ul class=\"list-disc\">\r\n<li>Help us provide personalized features</li>\r\n<li>Tailor our sites, applications to your interest</li>\r\n<li>To get in touch with you when necessary</li>\r\n<li>To provide the services requested by you</li>\r\n<li>To preserve social history as governed by existing law or policy Generally, we use anonymous traffic information to:</li>\r\n<li>Remind us of who you are in order to deliver to you a better and more personalized service from product offering, advertising and editorial perspectives;</li>\r\n<li>Recognize your access privileges to our Websites, mobile sites</li>\r\n<li>Make sure that you don\'t see the same ad repeatedly</li>\r\n<li>Administer our websites, track your session so that we can understand better how people use our sites/interfaces</li>\r\n</ul>\r\n<h4>With whom will your information be shared?</h4>\r\n<p>We will not use your financial information for any purpose other than to complete a transaction with you. We do not rent, sell or share your personal information and we will not disclose any of your personally identifiable information to third parties unless:</p>\r\n<ul class=\"list-disc\">\r\n<li>We have your permission</li>\r\n<li>To provide products or services you\'ve requested</li>\r\n<li>To help investigate, prevent or take action regarding unlawful and illegal activities, suspected fraud, potential threat to the safety or security of any person, violations of SP\'s terms of use or to defend against legal claims</li>\r\n<li>Special circumstances such as compliance with subpoenas, court orders, requests/order, notices from legal authorities or law enforcement agencies requiring such disclosure.</li>\r\n</ul>\r\n<h4>What choices are available to you regarding collection, use and distribution of your information?</h4>\r\n<p>You may change your interests at any time and may opt-in or opt-out of any marketing / promotional / newsletters mailings. SP reserves the right to send you certain service related communication, considered to be a part of your SP account without offering you the facility to opt-out. You may update your information and change your account settings at any time.</p>\r\n<p>Upon request, we will remove/block your personally identifiable information from our database, thereby cancelling your registration. However, your information may remain stored in archive on our servers even after the deletion or the termination of your account.</p>\r\n<p>If we plan to use your personally identifiable information for any commercial purposes, we will notify you at the time we collect that information and allow you to opt-out of having your information used for those purposes.</p>\r\n<h4>What security procedures are in place to protect information from loss, misuse or alteration?</h4>\r\n<p>To protect against the loss, misuse and alteration of the information under our control, we have in place appropriate physical, electronic and managerial procedures. For example, our servers are accessible only to authorized personnel and that your information is shared with respective personnel on need to know basis to complete the transaction and to provide the services requested by you.</p>\r\n<p>Although we will endeavor to safeguard the confidentiality of your personally identifiable information, transmissions made by means of the Internet or telecom or other network/s cannot be made absolutely secure. By using SP, you agree that we will have no liability for disclosure of your information due to errors in transmission or unauthorized acts of third parties.&nbsp;</p>\r\n<h4>Policy updates</h4>\r\n<p>We reserve the right to change or update this policy at any time by placing a prominent notice on our site. Such changes shall be effective immediately upon posting to this site.</p>\r\n<h4>Pricing information</h4>\r\n<p>While anishapublications.com strives to provide accurate product and pricing information, pricing or typographical errors may occur. Pricing of the products are subject to change without notice. anishapublications.com cannot confirm the price of a product until after you order. In the event that a product is listed at an incorrect price or with incorrect information due to an error in pricing or product information, anishapublications.com shall have the right, at our sole discretion, to refuse or cancel any orders placed for that product, unless the product has already been dispatched. In the event that an item is mis-priced, anishapublications.com may, at its discretion, either contact you for instructions or cancel your order and notify you of such cancellation. Unless the product ordered by you has been dispatched, your offer will not be deemed accepted and anishapublications.com will have the right to modify the price of the product and contact you for further instructions using the e-mail address provided by you during the time of registration, or cancel the order and notify you of such cancellation. In the event that anishapublications.com accepts your order the same shall be debited to your credit / debit card account and duly notified to you by email that the payment has been processed. The payment may be processed prior to anishapublications.com dispatch of the product that you have ordered. If we have to cancel the order after we have processed the payment, the said amount will be reversed back to your credit / debit card account.</p>\r\n<h4>Fraudulent / Declined transactions</h4>\r\n<p>anishapublications.com and its associated acquiring bank or financial institutions reserve the right to recover the cost of goods, collection charges and lawyers fees from persons using the Website fraudulently. anishapublications.com and its associated acquiring banks or financial institutions reserve the right to initiate legal proceedings against such persons for fraudulent use of the Website and any other unlawful acts or acts or omissions in breach of these terms and conditions.</p>\r\n<h4>Reviews, feedback, submissions</h4>\r\n<p>All reviews, comments, feedback, postcards, suggestions, ideas, and other submissions disclosed, submitted or offered to anishapublications.com on or by this Website or otherwise disclosed, submitted or offered in connection with your use of this Website (collectively, the \"Comments\") shall be and remain anishapublications.com property. Such disclosure, submission or offer of any Comments shall constitute an assignment to anishapublications.com of all worldwide rights, titles and interests in all copyrights and other intellectual properties in the Comments. Thus, anishapublications.com owns exclusively all such rights, titles and interests and shall not be limited in any way in its use, commercial or otherwise, of any Comments.</p>\r\n<p>anishapublications.com will be entitled to use, reproduce, disclose, modify, adapt, create derivative works from, publish, display and distribute any Comments you submit for any purpose whatsoever, without restriction and without compensating you in any way. anishapublications.com is and shall be under no obligation (1) to maintain any Comments in confidence; (2) to pay you any compensation for any Comments; or (3) to respond to any Comments. You agree that any Comments submitted by you to the Website will not violate this policy or any right of any third party, including copyright, trademark, privacy or other personal or proprietary right(s), and will not cause injury to any person or entity. You further agree that no Comments submitted by you to the Website will be or contain libelous or otherwise unlawful, threatening, abusive or obscene material, or contain software viruses, political campaigning, commercial solicitation, chain letters, mass mailings or any form of \'spam\'.</p>\r\n<p>anishapublications.com does not regularly review posted Comments, but does reserve the right (but not the obligation) to monitor and edit or remove any Comments submitted to the Website. You grant anishapublications.com the right to use the name that you submit in connection with any Comments. You agree not to use a false email address, impersonate any person or entity, or otherwise mislead as to the origin of any Comments you submit. You are and shall remain solely responsible for the content of any Comments you make and you agree to indemnify anishapublications.com and its affiliates for all claims resulting from any Comments you submit. anishapublications.com and its affiliates take no responsibility and assume no liability for any Comments submitted by you or any third party.</p>\r\n<h4>Use of Cookies</h4>\r\n<p>Cookies are small files, which many web sites transfer to your hard disk. They can inform the web site what pages you visit, and your preferences, which enable web sites to provide you with a more personalized service. You can set your browser to refuse cookies, or to warn you before accepting them. We use cookies, but most parts of our site can be accessed even if your cookies are turned off. But you may find there are parts of the site, which you cannot access if your cookies are turned off.</p>\r\n<h4>Limitation of liability</h4>\r\n<p>You expressly understand and agree that we shall not be liable for any direct, indirect, special, indicental, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data or other intangible loss (even if we have been advised of the possibility of such damages), resulting from or arising out of (i) the use of or the inability to use the service, (ii) the cost to obtain substitute services resulting from any transaction entered into on through the service, (iii) unauthorized access to or alteration of your data transmissions, (iv) statements or conduct of any third party on the service, or (v) any other matter relating to the service.</p>', 'Privacy Policy', NULL, NULL, 1, '2026-02-26 10:59:58.622', '2026-02-28 11:51:26.238'),
(7, 'contact', 'Contact Us', 'Contact Us', '', 'Contact Us', '', '', 1, '2026-02-26 10:59:58.625', '2026-02-26 10:59:58.625');

-- --------------------------------------------------------

--
-- Table structure for table `publisher`
--

CREATE TABLE `publisher` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `slug` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `publisher`
--

INSERT INTO `publisher` (`id`, `name`, `slug`, `isActive`, `createdAt`, `updatedAt`) VALUES
(1, 'Anisha Publications', 'anisha-publications', 1, '2026-02-27 20:19:37.000', '2026-02-27 14:55:46.478');

-- --------------------------------------------------------

--
-- Table structure for table `sitesetting`
--

CREATE TABLE `sitesetting` (
  `id` int(11) NOT NULL,
  `companyName` varchar(191) NOT NULL,
  `address` longtext DEFAULT NULL,
  `contactNumber` varchar(191) DEFAULT NULL,
  `emailAddress` varchar(191) DEFAULT NULL,
  `locationMap` longtext DEFAULT NULL,
  `cataloguePath` varchar(191) DEFAULT NULL,
  `facebookUrl` varchar(191) DEFAULT NULL,
  `xUrl` varchar(191) DEFAULT NULL,
  `instagramUrl` varchar(191) DEFAULT NULL,
  `linkedInUrl` varchar(191) DEFAULT NULL,
  `updatedAt` datetime(3) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sitesetting`
--

INSERT INTO `sitesetting` (`id`, `companyName`, `address`, `contactNumber`, `emailAddress`, `locationMap`, `cataloguePath`, `facebookUrl`, `xUrl`, `instagramUrl`, `linkedInUrl`, `updatedAt`, `createdAt`) VALUES
(1, 'Anisha Publications', '14, Pocket A-3, Sector 7\r\nRohini, New Delhi - 110085\r\nIndia.', '+91 9911245918', 'info@anishapublications.com', '<iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.568041147159!2d77.1143365450117!3d28.702565412973257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03e3d24be50f%3A0xfd6982b6c94440f!2s14%20Pocket%20A%2C%203%2C%20Pocket%203%2C%20Sector%207%2C%20Rohini%2C%20Delhi%2C%20110085!5e0!3m2!1sen!2sin!4v1772096711673!5m2!1sen!2sin\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\"></iframe>', 'storage/settings/catalogue-1772126414446-e3e575da7911f8.xls', 'https://www.facebook.com', 'https://www.x.com', 'https://www.instagram.com', 'https://www.linkedin.com', '2026-02-26 17:20:14.448', '2026-02-26 09:06:00.932');

-- --------------------------------------------------------

--
-- Table structure for table `subject`
--

CREATE TABLE `subject` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `slug` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `subject`
--

INSERT INTO `subject` (`id`, `name`, `slug`, `isActive`, `createdAt`, `updatedAt`) VALUES
(7, 'Agronomy', 'agronomy', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:44:33.172'),
(8, 'Animal Science', 'animal-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:44:36.148'),
(9, 'Dairy Science', 'dairy-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:44:45.162'),
(10, 'Economics', 'economics', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:44:48.159'),
(11, 'Entomology', 'entomology', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:44:53.247'),
(12, 'Fisheries', 'fisheries', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:45:04.280'),
(13, 'Food Science', 'food-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:45:09.630'),
(14, 'Horticulture', 'horticulture', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:45:14.997'),
(15, 'Plant Breeding', 'plant-breeding', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:47:10.358'),
(16, 'Plant Pathology', 'plant-pathology', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:46:58.180'),
(17, 'Poultry Science', 'poultry-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:46:52.941'),
(18, 'Soil Science', 'soil-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:46:48.925'),
(19, 'Veterinary Science', 'veterinary-science', 1, '2026-02-27 19:58:24.000', '2026-02-27 14:46:45.418');

-- --------------------------------------------------------

--
-- Table structure for table `university`
--

CREATE TABLE `university` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `address` varchar(191) DEFAULT NULL,
  `city` varchar(191) DEFAULT NULL,
  `state` varchar(191) DEFAULT NULL,
  `country` varchar(191) DEFAULT NULL,
  `postalCode` varchar(191) DEFAULT NULL,
  `contactPerson` varchar(191) DEFAULT NULL,
  `email` varchar(191) DEFAULT NULL,
  `mobile` varchar(191) DEFAULT NULL,
  `username` varchar(191) NOT NULL,
  `passwordHash` varchar(191) NOT NULL,
  `accessRights` enum('IP_BASED','LOGIN_BASED','BOTH') NOT NULL DEFAULT 'LOGIN_BASED',
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `university`
--

INSERT INTO `university` (`id`, `name`, `address`, `city`, `state`, `country`, `postalCode`, `contactPerson`, `email`, `mobile`, `username`, `passwordHash`, `accessRights`, `isActive`, `createdAt`, `updatedAt`) VALUES
(1, 'Testing University', 'Pitampura', 'New Delhi', 'Delhi', 'India', '110088', 'Mr. Prabhakar', 'mrprabhakar@gmail.com', '9988776655', 'testinguniversity', '$2b$10$Znx5gNqfgpkAxAzFaMZdZ..b0D7e3Ay7B0o8z3JEGWHHkWrU3ZxWa', 'BOTH', 1, '2026-02-20 20:36:36.768', '2026-02-26 21:09:35.473');

-- --------------------------------------------------------

--
-- Table structure for table `universitybook`
--

CREATE TABLE `universitybook` (
  `id` int(11) NOT NULL,
  `universityId` int(11) NOT NULL,
  `eisbn` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `universitybook`
--

INSERT INTO `universitybook` (`id`, `universityId`, `eisbn`, `createdAt`, `updatedAt`) VALUES
(1, 1, '383738373837383838', '2026-02-20 20:43:50.433', '2026-02-20 20:44:13.051');

-- --------------------------------------------------------

--
-- Table structure for table `universitydownload`
--

CREATE TABLE `universitydownload` (
  `id` int(11) NOT NULL,
  `universityId` int(11) NOT NULL,
  `eisbn` varchar(191) NOT NULL,
  `ipAddress` varchar(191) NOT NULL,
  `userAgent` longtext DEFAULT NULL,
  `deviceType` varchar(191) DEFAULT NULL,
  `browserName` varchar(191) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `universityip`
--

CREATE TABLE `universityip` (
  `id` int(11) NOT NULL,
  `universityId` int(11) NOT NULL,
  `ipAddress` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `universityip`
--

INSERT INTO `universityip` (`id`, `universityId`, `ipAddress`, `createdAt`, `updatedAt`) VALUES
(1, 1, '::1', '2026-02-20 20:43:04.747', '2026-02-20 20:43:04.747'),
(2, 1, '1.1.1.1', '2026-02-20 20:54:46.870', '2026-02-20 20:54:46.870'),
(3, 1, '2.2.2.2', '2026-02-20 20:54:46.882', '2026-02-20 20:54:46.882'),
(4, 1, '3.3.3.3', '2026-02-20 20:54:46.885', '2026-02-20 20:54:46.885');

-- --------------------------------------------------------

--
-- Table structure for table `universityresettoken`
--

CREATE TABLE `universityresettoken` (
  `id` int(11) NOT NULL,
  `universityId` int(11) NOT NULL,
  `tokenHash` varchar(191) NOT NULL,
  `expiresAt` datetime(3) NOT NULL,
  `usedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('090240fe-2563-47d0-a414-6ffcdcd66d14', 'c96dfc8fc49da9e97bd45d0858f4f193a0ee7944948a29ca6f43f2419e0ddb4f', '2026-02-26 20:00:35.396', '20260226200035_add_university_downloads_and_reset', NULL, NULL, '2026-02-26 20:00:35.184', 1),
('1a3c3a13-2c4e-4d16-9bd6-9dc06de4253b', '6dbd16ae7d4bc65b5abf26e40a1edbbcb183ab7d4090fa6082dc515dcc71196f', '2026-02-26 10:58:43.959', '20260226105843_add_pages_and_distributors', NULL, NULL, '2026-02-26 10:58:43.856', 1),
('2c54fd1a-8738-4b47-ae72-074442909044', '5ab29c0dfe774d7f8e2a3f7b82c0ae549c460720dc04faf893d17ed10d7f1462', '2026-02-20 12:51:46.063', '20260220125145_admin_milestone_subjects_publishers_books', NULL, NULL, '2026-02-20 12:51:45.785', 1),
('60aadbd5-be70-44e4-bc4c-e2fb6f6bb152', 'f862201083e03c935ee1c1e50e1380ccb1383296506501d9354cc978d0f4a7b4', '2026-02-20 12:50:56.408', '20260220094006_init', NULL, NULL, '2026-02-20 12:50:56.352', 1),
('6a718b06-441b-4251-a7d6-1f376542124f', '2fd7fa1e3ddad205a2e8aed73ff175044c68d8a12b803aa9b3b9a5be8696798d', '2026-02-20 19:47:19.530', '20260220194719_add_university_ip_ebooks', NULL, NULL, '2026-02-20 19:47:19.264', 1),
('c00e000c-29af-4fce-a6c8-da6028cb1466', '537f9cdd633c86b0e822faf716aa12715f9027f1d9b91373dd5e688a29dd5dfe', '2026-02-26 08:18:27.379', '20260226081827_home_slider_and_settings', NULL, NULL, '2026-02-26 08:18:27.310', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Admin_email_key` (`email`);

--
-- Indexes for table `book`
--
ALTER TABLE `book`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Book_isbn_key` (`isbn`),
  ADD UNIQUE KEY `Book_eisbn_key` (`eisbn`),
  ADD KEY `Book_subjectId_fkey` (`subjectId`),
  ADD KEY `Book_publisherId_fkey` (`publisherId`);

--
-- Indexes for table `distributor`
--
ALTER TABLE `distributor`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Distributor_isActive_idx` (`isActive`),
  ADD KEY `Distributor_name_idx` (`name`),
  ADD KEY `Distributor_email_idx` (`email`);

--
-- Indexes for table `homeslider`
--
ALTER TABLE `homeslider`
  ADD PRIMARY KEY (`id`),
  ADD KEY `HomeSlider_sortOrder_idx` (`sortOrder`);

--
-- Indexes for table `page`
--
ALTER TABLE `page`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Page_key_key` (`key`),
  ADD KEY `Page_isActive_idx` (`isActive`);

--
-- Indexes for table `publisher`
--
ALTER TABLE `publisher`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Publisher_name_key` (`name`),
  ADD UNIQUE KEY `Publisher_slug_key` (`slug`);

--
-- Indexes for table `sitesetting`
--
ALTER TABLE `sitesetting`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `subject`
--
ALTER TABLE `subject`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Subject_name_key` (`name`),
  ADD UNIQUE KEY `Subject_slug_key` (`slug`);

--
-- Indexes for table `university`
--
ALTER TABLE `university`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `University_username_key` (`username`),
  ADD UNIQUE KEY `University_email_key` (`email`);

--
-- Indexes for table `universitybook`
--
ALTER TABLE `universitybook`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UniversityBook_universityId_eisbn_key` (`universityId`,`eisbn`),
  ADD KEY `UniversityBook_universityId_idx` (`universityId`),
  ADD KEY `UniversityBook_eisbn_idx` (`eisbn`);

--
-- Indexes for table `universitydownload`
--
ALTER TABLE `universitydownload`
  ADD PRIMARY KEY (`id`),
  ADD KEY `UniversityDownload_universityId_idx` (`universityId`),
  ADD KEY `UniversityDownload_eisbn_idx` (`eisbn`),
  ADD KEY `UniversityDownload_ipAddress_idx` (`ipAddress`),
  ADD KEY `UniversityDownload_createdAt_idx` (`createdAt`);

--
-- Indexes for table `universityip`
--
ALTER TABLE `universityip`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UniversityIp_ipAddress_key` (`ipAddress`),
  ADD KEY `UniversityIp_universityId_idx` (`universityId`);

--
-- Indexes for table `universityresettoken`
--
ALTER TABLE `universityresettoken`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UniversityResetToken_tokenHash_key` (`tokenHash`),
  ADD KEY `UniversityResetToken_universityId_idx` (`universityId`),
  ADD KEY `UniversityResetToken_expiresAt_idx` (`expiresAt`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `book`
--
ALTER TABLE `book`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=64;

--
-- AUTO_INCREMENT for table `distributor`
--
ALTER TABLE `distributor`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `homeslider`
--
ALTER TABLE `homeslider`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `page`
--
ALTER TABLE `page`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `publisher`
--
ALTER TABLE `publisher`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `sitesetting`
--
ALTER TABLE `sitesetting`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `subject`
--
ALTER TABLE `subject`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `university`
--
ALTER TABLE `university`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `universitybook`
--
ALTER TABLE `universitybook`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `universitydownload`
--
ALTER TABLE `universitydownload`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `universityip`
--
ALTER TABLE `universityip`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `universityresettoken`
--
ALTER TABLE `universityresettoken`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `book`
--
ALTER TABLE `book`
  ADD CONSTRAINT `Book_publisherId_fkey` FOREIGN KEY (`publisherId`) REFERENCES `publisher` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `Book_subjectId_fkey` FOREIGN KEY (`subjectId`) REFERENCES `subject` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `universitybook`
--
ALTER TABLE `universitybook`
  ADD CONSTRAINT `UniversityBook_universityId_fkey` FOREIGN KEY (`universityId`) REFERENCES `university` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `universitydownload`
--
ALTER TABLE `universitydownload`
  ADD CONSTRAINT `UniversityDownload_universityId_fkey` FOREIGN KEY (`universityId`) REFERENCES `university` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `universityip`
--
ALTER TABLE `universityip`
  ADD CONSTRAINT `UniversityIp_universityId_fkey` FOREIGN KEY (`universityId`) REFERENCES `university` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `universityresettoken`
--
ALTER TABLE `universityresettoken`
  ADD CONSTRAINT `UniversityResetToken_universityId_fkey` FOREIGN KEY (`universityId`) REFERENCES `university` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
