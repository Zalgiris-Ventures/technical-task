import { Entity, PrimaryKey, Property } from '@mikro-orm/core';
import { v4 } from 'uuid';

@Entity()
export class PlayerEntity {
  @PrimaryKey()
  readonly id: string;

  @Property()
  readonly name: string;

  @Property()
  readonly teamId: string; // This might be your extra points ;)

  @Property()
  readonly createdAt: Date = new Date();

  @Property()
  readonly updatedAt: Date = new Date();

  constructor(props: Omit<PlayerEntity, 'id' | 'createdAt' | 'updatedAt'>) {
    this.id = v4();
    this.name = props.name;
    this.teamId = props.teamId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
