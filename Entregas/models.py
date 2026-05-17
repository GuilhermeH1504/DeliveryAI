from django.db import models
from Produtos.models import Produto

# Create your models here.


class transportadoras(models.Model):
    cnpj = models.CharField(max_length=14)
    nome = models.CharField(max_length = 255)
    cep = models.CharField(max_length = 8)
    bairro = models.CharField(max_length = 255)
    cidade = models.CharField(max_length = 255)
    uf = models.CharField(max_length = 2)

class Entregas(models.Model):
    produtos = models.ForeignKey(Produto, on_delete=models.CASCADE)
    transportadoras = models.ForeignKey(transportadoras, on_delete=models.CASCADE)

    cep_origem = models.CharField(max_length = 8)
    cep_destino = models.CharField(max_length = 8)

    cidade_origem = models.CharField(max_length = 255)
    cidade_destino = models.CharField(max_length = 255)
    uf_origem = models.CharField(max_length = 2)
    uf_destino = models.CharField(max_length = 2)

    tipo_frete = models.CharField(max_length = 255)
    data_pedido = models.DateField()
    data_postagem = models.DateField()
    data_entrega = models.DateField()

    valor_frete = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True) 
    valor_total_pedido = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    criado_em  = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)

class PrevisaoEntrega(models.Model):
    entregas = models.ForeignKey(Entregas, on_delete=models.CASCADE)
    dias_previstos = models.DecimalField(max_digits=5, decimal_places=2)
    data_prevista = models.DateField()
    data_minima = models.DateField(null=True, blank=True)
    data_maxima = models.DateField(null=True, blank=True)

    modelo_usado = models.CharField(max_length=100)
    erro_dias = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)

    criado_em = models.DateTimeField(auto_now_add=True)
