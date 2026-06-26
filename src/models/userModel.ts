import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../db/sequlize';
import { STATUS } from '../Config/types';

type UserAttributes ={
  id: string;
  email: string;
  full_name: string;
  password?: string;
  status: number;
  updated_by?: string | null;
  created_by?: string | null;
  readonly created_on?:  Date;
   updated_on?:  Date;
}

type UserCreationAttributes = Optional<
  UserAttributes,
  | 'id'
  | 'status'
  | 'updated_by'
  | 'created_by'
  | 'created_on'
  | 'updated_on'
>;

class User
  extends Model<UserAttributes, UserCreationAttributes> // Model<FullDatabaseRow, FieldsNeededWhenCreating>
  implements UserAttributes //Means this class must contain all fields from UserAttributes.
{
  public id!: string;
  public email!: string;
  public full_name!: string;
  public password!: string;
  public status!: number;
  public updated_by!: string | null;
  public created_by!: string | null;
  public readonly created_on!: Date;
  public updated_on!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      unique: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    full_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: STATUS.inactive, // Default to 'pending' status
    },
    updated_by: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    created_by: {
    type: DataTypes.UUID,
    allowNull: true,
    },
    created_on: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: true,
    },
    updated_on: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'core_user',
    modelName: 'User',
    freezeTableName: true,
    timestamps: false,
  }
);

export default User;
