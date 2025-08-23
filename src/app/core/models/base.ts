export interface IBaseDto {
    id: number;
}

export interface IBaseResponseDto<T> {
    data: T[];
}