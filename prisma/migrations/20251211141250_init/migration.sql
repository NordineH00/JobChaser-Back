-- CreateTable
CREATE TABLE `USER` (
    `id` VARCHAR(36) NOT NULL,
    `first_name` VARCHAR(50) NULL,
    `last_name` VARCHAR(50) NULL,
    `birthday` DATE NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `pseudo` VARCHAR(100) NOT NULL,
    `avatar_url` VARCHAR(255) NULL,
    `address_id` VARCHAR(36) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `USER_email_key`(`email`),
    UNIQUE INDEX `USER_pseudo_key`(`pseudo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TOKEN` (
    `token` VARCHAR(128) NOT NULL,
    `type` ENUM('REFRESH_TOKEN', 'ACTIVATE_ACCOUNT', 'RESET_PASSWORD') NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expires_at` DATETIME(3) NULL,

    UNIQUE INDEX `TOKEN_type_user_id_key`(`type`, `user_id`),
    PRIMARY KEY (`token`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `COMPANY` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `registration_number` INTEGER NULL,
    `comment` TEXT NULL,
    `user_id` VARCHAR(36) NOT NULL,
    `address_id` VARCHAR(36) NULL,
    `is_favorite` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `COMPANY_name_key`(`name`),
    UNIQUE INDEX `COMPANY_registration_number_key`(`registration_number`),
    INDEX `idx_company_user_id`(`user_id`),
    INDEX `idx_company_address_id`(`address_id`),
    INDEX `idx_company_user_favorite`(`user_id`, `is_favorite`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `APPLICATION` (
    `id` VARCHAR(36) NOT NULL,
    `job_title` VARCHAR(255) NOT NULL,
    `job_reference` VARCHAR(255) NULL,
    `app_status` ENUM('PENDING', 'CLOSED', 'ACCEPTED', 'REJECTED') NOT NULL,
    `phone_number` VARCHAR(20) NULL,
    `contact` VARCHAR(100) NULL,
    `email` VARCHAR(255) NULL,
    `observation` TEXT NULL,
    `user_id` VARCHAR(36) NOT NULL,
    `company_id` VARCHAR(36) NULL,
    `is_favorite` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `APPLICATION_job_reference_key`(`job_reference`),
    INDEX `idx_application_user_id`(`user_id`),
    INDEX `idx_application_company_id`(`company_id`),
    INDEX `idx_application_user_favorite`(`user_id`, `is_favorite`),
    INDEX `idx_application_user_status`(`user_id`, `app_status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EVENT` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `event_type` ENUM('INTERVIEW', 'JOB_FAIR', 'JOB_DATING', 'CONFERENCE', 'OTHER') NULL,
    `start_time` DATETIME(0) NOT NULL,
    `duration` INTEGER NULL,
    `event_status` ENUM('UPCOMING', 'FINISHED', 'DONE', 'CANCELED') NOT NULL DEFAULT 'UPCOMING',
    `remark` TEXT NULL,
    `user_id` VARCHAR(36) NOT NULL,
    `company_id` VARCHAR(36) NULL,
    `address_id` VARCHAR(36) NOT NULL,
    `application_id` VARCHAR(36) NULL,
    `is_remote` BOOLEAN NOT NULL DEFAULT false,
    `meeting_URL` VARCHAR(255) NULL,
    `meeting_software` VARCHAR(255) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `idx_event_user_id`(`user_id`),
    INDEX `idx_event_company_id`(`company_id`),
    INDEX `idx_event_address_id`(`address_id`),
    INDEX `idx_event_application_id`(`application_id`),
    INDEX `idx_event_user_starttime`(`user_id`, `start_time`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ADDRESS` (
    `id` VARCHAR(36) NOT NULL,
    `street_name` VARCHAR(255) NOT NULL,
    `street_number` VARCHAR(50) NULL,
    `zip_code` VARCHAR(50) NOT NULL,
    `city` VARCHAR(255) NOT NULL,
    `country` VARCHAR(255) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ROLE` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(50) NOT NULL,
    `description` VARCHAR(255) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `ROLE_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PERMISSION` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `description` TEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_UserRole` (
    `A` VARCHAR(36) NOT NULL,
    `B` VARCHAR(36) NOT NULL,

    UNIQUE INDEX `_UserRole_AB_unique`(`A`, `B`),
    INDEX `_UserRole_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_RolePermission` (
    `A` VARCHAR(36) NOT NULL,
    `B` VARCHAR(36) NOT NULL,

    UNIQUE INDEX `_RolePermission_AB_unique`(`A`, `B`),
    INDEX `_RolePermission_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `USER` ADD CONSTRAINT `USER_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `ADDRESS`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `TOKEN` ADD CONSTRAINT `TOKEN_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `USER`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `COMPANY` ADD CONSTRAINT `COMPANY_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `USER`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `COMPANY` ADD CONSTRAINT `COMPANY_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `ADDRESS`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `APPLICATION` ADD CONSTRAINT `APPLICATION_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `USER`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `APPLICATION` ADD CONSTRAINT `APPLICATION_company_id_fkey` FOREIGN KEY (`company_id`) REFERENCES `COMPANY`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `EVENT` ADD CONSTRAINT `EVENT_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `USER`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `EVENT` ADD CONSTRAINT `EVENT_company_id_fkey` FOREIGN KEY (`company_id`) REFERENCES `COMPANY`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `EVENT` ADD CONSTRAINT `EVENT_address_id_fkey` FOREIGN KEY (`address_id`) REFERENCES `ADDRESS`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `EVENT` ADD CONSTRAINT `EVENT_application_id_fkey` FOREIGN KEY (`application_id`) REFERENCES `APPLICATION`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `_UserRole` ADD CONSTRAINT `_UserRole_A_fkey` FOREIGN KEY (`A`) REFERENCES `ROLE`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_UserRole` ADD CONSTRAINT `_UserRole_B_fkey` FOREIGN KEY (`B`) REFERENCES `USER`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_RolePermission` ADD CONSTRAINT `_RolePermission_A_fkey` FOREIGN KEY (`A`) REFERENCES `PERMISSION`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_RolePermission` ADD CONSTRAINT `_RolePermission_B_fkey` FOREIGN KEY (`B`) REFERENCES `ROLE`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
