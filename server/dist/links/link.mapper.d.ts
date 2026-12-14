import { Link } from "./entities/link.entites";
import { LinkDto } from "./link.dto";
export declare class LinkMapper {
    static toLinkDto(link: Link, baseUrl: string): LinkDto;
}
