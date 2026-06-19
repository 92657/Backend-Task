import User from "../Model/UserSchema.js";
import Incident from "../Model/IncidentSchema.js";
import { generate, jsk } from "../Mw.js";


export const Register = (req, res) => {
  const { Name, Email, Password } = req.body;

  const user = new User({
    Name,
    Email,
    Password,
  });

  user
    .save()
    .then(() => {
      res.send({
        msg: "User created successfully",
      });
    })
    .catch((err) => {
      res.send({
        msg: err.message,
      });
    });
};

export const Login = (req, res) => {
  const { Email, Password } = req.body;

  User.findOne({ Email, Password })
    .then((user) => {
      if (user) {
         const token = generate({
        id: user._id,
        email: user.Email,
      });
        res.send({
          msg: "Login successful",token
        });
      } else {
        res.send({
          msg: "Invalid email or password",
        });
      }
    })
    .catch((err) => {
      res.send({
        msg: err.message,
      });
    });
};

export const incident = (req, res) => {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress;

  const timestamp = new Date().toISOString();

  const log = `[${timestamp}] - SUCCESS: Incident logged from IP: ${ip}`;

  const newIncident = new Incident({
    log,
  });

  newIncident
    .save()
    .then(() => {
      res.send({
        msg: "Incident logged successfully",
      });
    })
    .catch((err) => {
      res.send({
        msg: err.message,
      });
    });
};

export const count = (req, res) => {
  Incident.countDocuments()
    .then((count) => {
      res.send({
        totalIncidents: count,
      });
    })
    .catch((err) => {
      res.send({
        msg: err.message,
      });
    });
};