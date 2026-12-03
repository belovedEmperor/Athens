import { matchedData } from "express-validator";
import { objIsEmpty, prisma } from "../lib/prisma.js";
import { idRules } from "../validators/commonValidators.js";
import { validate } from "../validators/index.js";
import { sendBodyError } from "../lib/responses.js";
import { createRules, updateRules } from "../validators/chatsValidators.js";

const include = {
  members: {
    include: {
      user: {
        include: { userProfile: true },
        omit: { email: true, password: true, createdAt: true, updatedAt: true },
      },
    },
  },
  messages: {
    include: {
      user: {
        include: { userProfile: true },
        omit: { email: true, password: true, createdAt: true, updatedAt: true },
      },
    },
  },
};

const mapMembersToData = (members) =>
  members.map((member) => {
    return { userId: member.id, role: member.role };
  });

export const get = [
  ...validate(idRules()),
  async (req, res, next) => {
    try {
      const { id } = matchedData(req);
      const chat = await prisma.chat.findUnique({
        where: { id },
        include,
      });
      if (!chat) return res.sendStatus(404);
      res.json(chat);
    } catch (err) {
      next(err);
    }
  },
];

export const getMine = async (req, res, next) => {
  try {
    const chats = await prisma.chatMember.findMany({
      where: { userId: req.user.id },
      include: { chat: { include } },
    });
    if (chats.length <= 0) return res.sendStatus(404);
    res.json(chats);
  } catch (err) {
    next(err);
  }
};

export const getDirect = [
  ...validate(idRules("userId")),
  async (req, res, next) => {
    try {
      const { userId } = matchedData(req);

      const aId = Math.min(req.user.id, userId);
      const bId = Math.max(req.user.id, userId);
      const chat = await prisma.chat.findUnique({
        where: { memberAId_memberBId: { memberAId: aId, memberBId: bId } },
        include,
      });
      if (!chat) return res.sendStatus(404);
      res.json(chat);
    } catch (err) {
      next(err);
    }
  },
];

export const create = [
  ...validate(createRules()),
  async (req, res, next) => {
    try {
      const { type, name, members } = matchedData(req);

      const data = {
        type,
        name,
        members: { createMany: { data: mapMembersToData(members) } },
      };
      if (type === "DIRECT") {
        data.memberAId = Math.min(members[0].id, members[1].id);
        data.memberBId = Math.max(members[0].id, members[1].id);
      }

      const chat = await prisma.chat.create({
        data,
        include,
      });
      res.status(201).json(chat);
    } catch (err) {
      next(err);
    }
  },
];

export const update = [
  ...validate(updateRules()),
  async (req, res, next) => {
    try {
      const { id, name, members } = matchedData(req);

      const where = { id };
      const data = {};
      if (name) {
        data.name = name;
        where.name = { not: name };
      }
      if (members) {
        const membersData = mapMembersToData(members);
        data.members = membersData;
        where.members = { not: membersData };
      }

      if (objIsEmpty(data))
        return sendBodyError(res, { msg: "Received no data." });
      const chat = await prisma.chat.update({
        where,
        data,
        include,
      });
      res.json(chat);
    } catch (err) {
      next(err);
    }
  },
];

export const remove = [
  ...validate(idRules()),
  async (req, res, next) => {
    try {
      const { id } = matchedData(req);
      await prisma.chat.delete({ where: { id } });
      res.sendStatus(204);
    } catch (err) {
      next(err);
    }
  },
];
