import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UnauthorizedException,
} from "@nestjs/common";
import { CreateLinkDto } from "./link.dto";
import { LinkService } from "./link.service";
import { messages } from "../constants/messages";
import { Request } from "express";

@Controller("links")
export class LinkController {
  constructor(private _linkService: LinkService) {}
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createLink(@Body() linkDto: CreateLinkDto, @Req() req: Request) {
    const user = req.user;
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    const link = await this._linkService.createLink(user.userId, linkDto);
    return {
      message: messages.success.LINK_CREATED,
      data: link,
    };
  }
}
