from django.shortcuts import redirect, render

from Entregas.models import Entregas

# Create your views here.

def home(request):
    return render(request, 'home.html')

def criar_entrega(request):
    form  = EntregaForm(request.POST or None)

    if form.is_valid():
        rota = form.save()
        origem = f"{rota.cidade_origem}, {rota.uf_origem}"
        destino = f"{rota.cidade_destino}, {rota.uf_destino}"

        return redirect('home')

    else:
        form = EntregaForm()
    return render(request, 'criar_entrega.html', {'form': form})


def calular_valor_frete(request, entrega_id):
    if request.method == 'POST':
        entrega = Entregas.objects.get(id=entrega_id)
        # Coleta os dados enviados pelo front end
        cep_origem = request.POST.get('cep_origem')
        cep_destino = request.POST.get('cep_destino')

        peso = float(request.POST.get('peso', 0.0))
           
def deletar_entrega(request, entrega_id):
    
    if request.method == 'POST':
        entrega = Entregas.objects.get(id=entrega_id)
        entrega.delete()
    return redirect('home')