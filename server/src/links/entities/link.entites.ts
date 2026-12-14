import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

@Entity("links")
export class Link {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index()
  @Column({ name: "user_id", type: "uuid" })
  userId: string;

  @Column({ name: "original_url", type: "text" })
  originalUrl: string;

  @Index({ unique: true })
  @Column({ name: "short_code", type: "varchar", length: 20 })
  shortCode: string;

  @Column({ name: "title", type: "varchar", length: 150, nullable: true })
  title: string | null;

  @Column({ name: "description", type: "text", nullable: true })
  description: string | null;

  @Column({ name: "is_active", type: "boolean", default: true })
  isActive: boolean;

  @Column({ name: "expires_at", type: "timestamptz", nullable: true })
  expiresAt: Date | null;

  @Column({ name: "click_count", type: "integer", default: 0 })
  clickCount: number;

 @Column({ name: "last_clicked_at", type: "timestamptz", nullable: true })
lastClickedAt: Date | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
