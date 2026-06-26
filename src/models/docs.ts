import { DataTypes, Model, Optional } from 'sequelize'
import { sequelize } from '../db/sequlize';

interface DOC_ATTRIBUTES{
    id?:string,
    doc_name:string,
    parent_id:string,
    folder:boolean,
    root_folder:string | null,
    doc_status:number,
    doc_ext:string,
    blob_key:string,
    created_by:string,
    updated_by?:string,
    readonly created_on:Date,
    updated_on:Date,
}

interface DOC_CREATION_ATTRIBUTES extends Optional<DOC_ATTRIBUTES,
'id'|'created_on'|'updated_on'| 'created_by'| 'updated_by'| 'root_folder'>{};

class DocModel extends Model<DOC_ATTRIBUTES, DOC_CREATION_ATTRIBUTES> implements DOC_ATTRIBUTES{
    public id !:string;
    public doc_name!:string;
    public parent_id!:string;
    public folder!:boolean;
    public root_folder!:string | null;
    public doc_status!:number;
    public doc_ext!:string;
    public blob_key!:string;
    public created_by!:string;
    public updated_by!:string;
    public readonly created_on!:Date;
    public updated_on!:Date;     
}

DocModel.init({
    id:{
        type:DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
    },
    doc_name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    parent_id:{ 
        type:DataTypes.UUID,
        allowNull:false,
    },
    folder:{
        type:DataTypes.BOOLEAN, 
        allowNull:false,        
    },
    root_folder:{
        type:DataTypes.UUID,
        allowNull:true
    },
    doc_status:{
        type:DataTypes.NUMBER,
        allowNull:false,
    },
    doc_ext:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    blob_key:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    created_by:{
        type:DataTypes.UUID,
        allowNull:false,
    },
    updated_by:{
        type:DataTypes.UUID,
        allowNull:true,
    },
    created_on:{
        type:DataTypes.DATE,
        allowNull:false,
    },
    updated_on:{
        type:DataTypes.DATE,
        allowNull:false,
    },
},{
    sequelize,
    tableName:'core_docs',
    freezeTableName: true,
    timestamps:true,

})
export default DocModel;