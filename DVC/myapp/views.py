from django.shortcuts import render

def index(request):
    return render(request, 'myapp/index.html')

def contacts(request):
    return render(request, 'myapp/contacts.html')

def about(request):
    return render(request, 'myapp/about.html')

def services(request):
    return render(request, 'myapp/services.html')


def send_sms_notification(request):
    if request.method == 'POST':
        phone = request.POST.get('phone')
        date = request.POST.get('date')
        # Отправка SMS через API
        # sms_service.send(phone, f"Напоминание: соревнования {date}")
        return JsonResponse({'status': 'success'})