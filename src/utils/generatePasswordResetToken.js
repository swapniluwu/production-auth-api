import crypto from "crypto";

const generatePasswordResetToken = () => {

    return crypto.randomBytes(32).toString("hex");

};

export default generatePasswordResetToken;