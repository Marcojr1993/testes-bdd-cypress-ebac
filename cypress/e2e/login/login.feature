# language: pt

Funcionalidade: Login na EBAC-SHOP
  Como cliente da loja
  Quero fazer login na minha conta
  Para acessar meus pedidos e dados pessoais

  Contexto:
    Dado que estou na página de login da EBAC-SHOP

  @sucesso
  Cenário: Login com sucesso
    Quando informo o e-mail "marco.suelio@hotmail.com" e a senha "123456"
    E clico no botão de login
    Então devo ver a mensagem de boas-vindas na minha conta

  @falha
  Cenário: Login com e-mail inválido
    Quando informo o e-mail "errouser@hotmail.com" e a senha "123456"
    E clico no botão de login
    Então devo ver a mensagem de erro de e-mail desconhecido

  @falha
  Cenário: Login com senha inválida
    Quando informo o e-mail "marco.suelio@hotmail.com" e a senha "1234567"
    E clico no botão de login
    Então devo ver a mensagem de erro de senha incorreta

  @falha
  Cenário: Login com campos vazios
    Quando clico no botão de login sem preencher os campos
    Então devo ver a mensagem pedindo para informar o e-mail
