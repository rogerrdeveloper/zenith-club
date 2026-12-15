CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`created` integer NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`age` text NOT NULL,
	`interest` text NOT NULL,
	`campaign` text NOT NULL,
	`rate_key` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `revisions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`created` integer NOT NULL,
	`author` text NOT NULL,
	`contents` text NOT NULL
);
