import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../Config/aws";

export const generateS3Url = async ({ feature, tenantId, tenantName, fileName, body, contentType }: { feature: string, tenantId: string, fileName: string, tenantName: string, body: Buffer, contentType: string }): Promise<void> => {
    const key = `${tenantName}/${tenantId}/${feature}/${fileName}`
    const url = await s3.send(
        new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET,
            Key: key,
            Body: body,
            ContentType: contentType
        })
    );
}