import dbConnect from "@/utils/dbConnect";
import { UserInfo } from "@/models/UserInfo.js";
import { User } from "@/models/User";

export async function GET(request) {
  await dbConnect();

  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return new Response(JSON.stringify({ error: "Username is required" }), {
      status: 400,
    });
  }

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
      });
    }

    const data = await UserInfo.findById(user.userInfo);

    if (!data) {
      return new Response(JSON.stringify({ error: "User info not found" }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify({ ...data.toObject(), username: user.username }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
    });
  }
}
