import { Type } from "class-transformer"
import { IsOptional, IsPositive, Min } from "class-validator"

export class PaginationDto {
  @IsOptional()   
  @IsPositive()
  @Type(() => Number) //Transforma el valor a number
  limit?: number    //Cuantos registros quiero traer

  @IsOptional()   
  @IsPositive()
  @Type(() => Number) //Transforma el valor a number
  @Min(0)
  offset?: number   //A partir de que registro quiero traer
}