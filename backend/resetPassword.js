import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const newPassword = "mehri2005";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const user = await User.findOneAndUpdate(
      { email: "mehriban@gmail.com" },
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      console.log("İstifadəçi tapılmadı!");
    } else {
      console.log("Şifrə uğurla yeniləndi!");
      console.log("Rol:", user.role);
    }
  } catch (error) {
    console.error("Xəta:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();