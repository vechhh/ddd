from django.shortcuts import render

def main (request):
    return render(request, 'main.html')


def test (request):
    return render(request, 'test.html')

def format (request):
    return render(request, 'format.html')
def teachers (request):
    return render(request, 'teachers.html')
def bxod (request):
    return render(request, 'bxod.html')
def login (request):
    return render(request, 'login.html')
def kyrs (request):
    return render(request, 'kyrs.html')