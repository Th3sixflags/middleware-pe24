import * as UserModel from "../models/userModel.js";

export const getAll = async () => {
    return await UserModel.findAll()
}

export const getById = async (id) => {
    const user = await UserModel.findById(id);
    if(!user) throw new Error(`El usuario con id: ${id} no existe`);
    return user;
}

export const create = async ({name, email}) => {
    if(!name) throw new Error("El campo name es requerido");
    if(!email) throw new Error("El campo email es requerido");
    return await UserModel.createUser({name, email});
}

export const update = async (id, data) => {
    const existingUser = await UserModel.findById(id);
    
    const dataToUpdate = {
        name: data.name || existingUser.name,
        email: data.email || existingUser.email
    };

    return await UserModel.updateUser(id, dataToUpdate);
}

export const remove = async (id) => {
    const deleted = await UserModel.removeUser(id);
    
    if(!deleted) throw new Error(`Usuario con id ${id} no encontrado`);
    
    return {
        message: `Usuario ${id} eliminado `
    };
}