import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
  users = [
    {
      id: 1,
      username: 'Mohamed',
      email: 'mohamed@esprit.tn',
      status: 'active',
    },
    {
      id: 2,
      username: 'Sarra',
      email: 'sarra@esprit.tn',
      status: 'inactive',
    },
    {
      id: 3,
      username: 'Ali',
      email: 'ali@esprit.tn',
      status: 'inactive',
    },
    {
      id: 4,
      username: 'Eya',
      email: 'eya@esprit.tn',
      status: 'active',
    },
  ];

  @Get('show/:id')
  getUserById(@Param('id') id: string) {
      if (id) {
          const userId = Number(id); // conversion en number
      return this.users.find((user) => user.id === userId) ?? 'User not found';
      }
      return this.users;
 }
}
