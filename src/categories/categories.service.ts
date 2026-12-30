import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const category = await this.prisma.categories.create({
      data: createCategoryDto,
    });
    return category;
  }

  async findAll() {
    const categories = await this.prisma.categories.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return categories;
  }

  async findOne(id: string) {
    const category = await this.prisma.categories.findUnique({
      where: {
        id,
      },
    });
    if (!category) {
      throw new NotFoundException('Category not found!');
    }
    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.prisma.categories.findUnique({
      where: {
        id,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found!');
    }
    const categoryUpdated = await this.prisma.categories.update({
      where: { id },
      data: updateCategoryDto,
    });

    return categoryUpdated;
  }

  async remove(id: string) {
    const category = await this.prisma.categories.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException('Category not found!');
    }
    const deletedCategory = await this.prisma.categories.delete({
      where: { id },
    });
    return deletedCategory;
  }
}
