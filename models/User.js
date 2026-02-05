import {model, models, Schema} from "mongoose";

const UserSchema = new Schema({
  username: {type: String, required: true, unique: true},
  email: {type: String, required: true, unique: true},
  password: {type: String},
  userInfo: {
    type: Schema.Types.ObjectId,
    ref: 'UserInfo',
  },
}, {timestamps: true});


export const User = models?.User || model('User', UserSchema);