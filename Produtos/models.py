from django.db import models

# Create your models here.

class Produto(models.Model):
    codigo_externo = models.CharField(max_length=100, unique=True, null=True, blank=True)
    nome = models.CharField(max_length=255, blank=True)
    categoria = models.CharField(max_length=100, blank=True)
    peso_g = models.PositiveIntegerField(null=True, blank=True)
    comprimento_cm = models.PositiveIntegerField(null=True, blank=True)
    altura_cm = models.PositiveIntegerField(null=True, blank=True)
    largura_cm = models.PositiveIntegerField(null=True, blank=True)

    class Meta:
        ordering = ["categoria", "nome"]

    def __str__(self):
        return self.nome or self.codigo_externo or f"Produto {self.pk}"
    