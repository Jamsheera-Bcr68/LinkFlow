import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
  UnauthorizedException,
} from "@nestjs/common";
import { CreateLinkDto } from "./link.dto.js";
import { LinkService } from "./link.service.js";
import { messages } from "../constants/messages.js";
import { Request } from "express";
import { Query } from "@nestjs/common";

@Controller("links")
export class LinkController {
  constructor(private _linkService: LinkService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createLink(@Body() linkDto: CreateLinkDto, @Req() req: Request) {
    const user = req.user;
    console.log("userFrom linkcontroller", user);

    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    const newLink = await this._linkService.createLink(user.userId, linkDto);
    return {
      message: messages.success.LINK_CREATED,
      newLink,
    };
  }

  @Get("dashboard")
  @HttpCode(HttpStatus.OK)
  async getDashboarData(@Req() req: Request) {
    const user = req.user;
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    const data = await this._linkService.dashboardData(user.userId);
    return data;
  }

  @Get("redirect/:shortCode")
  @HttpCode(HttpStatus.OK)
  async getRedirectUrl(@Param("shortCode") shortCode: string) {
    console.log("from redirect method", shortCode);
    if (!shortCode)
      throw new BadRequestException(messages.error.NOT_FOUND("Shorcode"));
    const originalUrl = await this._linkService.getOriginalUrl(shortCode);

    return {
      message: messages.success.ITEM_FETCHED("Original Url"),
      originalUrl,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllLinks(
    @Query("search") search: string,
    @Query("page") page: string,
    @Query("limit") limit: string,
    @Query("sortBy") sortBy: "newest" | "oldest",
    @Req() req: Request,
  ) {
    const user = req.user;

    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    const data = await this._linkService.getAllLinks(
      user.userId,
      search,
      parseInt(page),
      parseInt(limit),

      sortBy,
    );
    return { message: messages.success.ITEM_FETCHED("Links"), ...data };
  }

  @Delete('/:linkId')
  @HttpCode(HttpStatus.OK)
  async deleteLink(@Param("linkId") linkId:string ,@Req() req:Request){

     const user = req.user;
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    if (!linkId)
      throw new BadRequestException(messages.error.NOT_FOUND("Link id"));
   await this._linkService.deleteLinkById(user.userId,linkId);
   return {message:messages.success.LINK_DELETED}

  }

}
