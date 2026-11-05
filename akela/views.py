from django.shortcuts import render

web_name = "Akela"
def akelaIndex(request):
    template = "index.html"
    context = {
        "web_name":web_name,
        "hola":"hola mundo",
    }
    return render(request, template, context)
