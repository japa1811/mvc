import { ProdutoModel } from './../models/ProdutoModel';
import { Request, Response } from "express";

import { ProdutoModel, ProdutoModel } from "../models/ProdutoModel";

const ProdutoModel = new ProdutoModel()


export const getProdutos =
    async(req: Request,res: Response)=>{

        try {

            const produtos =await ProdutoModel.getAll();

        }catch (error) {
            res.status(500).json({message: ' error ao buscar produtos',error})
        }
    }