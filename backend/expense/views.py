from django.shortcuts import render
from django.http import JsonResponse                   # as we use react frontend so we need to change the response to json 
from django.views.decorators.csrf import csrf_exempt 
from .models import * 
from django.db.models import Sum
import json # this is used to exempt csrf token validation 
@csrf_exempt
def signup(request):
    if request.method == "POST":
        try:
            print("[DEBUG] signup request.body:", request.body)  # debug log
            data = json.loads(request.body)

            # React sends 'FullName' (capital N) — match exactly
            fullname = data.get('FullName')
            email    = data.get('Email')
            password = data.get('Password')

            if not fullname or not email or not password:
                return JsonResponse(
                    {'status': 'error', 'message': 'All fields (FullName, Email, Password) are required'},
                    status=400
                )

            if UserDetail.objects.filter(Email=email).exists():
                return JsonResponse({'status': 'error', 'message': 'Email already exists'}, status=400)

            UserDetail.objects.create(Fullname=fullname, Email=email, Password=password)
            return JsonResponse({'status': 'success', 'message': 'User registered successfully'}, status=201)

        except json.JSONDecodeError:
            return JsonResponse({'status': 'error', 'message': 'Invalid JSON body'}, status=400)
        except Exception as e:
            print("[ERROR] signup exception:", str(e))
            return JsonResponse({'status': 'error', 'message': str(e)}, status=500)

    return JsonResponse({'status': 'error', 'message': 'Method not allowed'}, status=405)

@csrf_exempt  
def login(request):
    if request.method == "POST":
        data = json.loads(request.body)
        email= data.get('Email')
        password= data.get('Password')
        try:
            user = UserDetail.objects.get(Email=email, Password=password)
            return JsonResponse({'message':'Login successful','userId':user.id,'userName':user.Fullname},status=200)
        except:
           return JsonResponse({'message':'User or password is incorrect'},status=400)
       
@csrf_exempt
def add_expense(request):
    if request.method != "POST":
        return JsonResponse({'message': 'Invalid request method'}, status=405)

    try:
        data = json.loads(request.body)

        user_id = data.get('UserId')
        expense_date = data.get('ExpenseDate')
        expense_item = data.get('ExpenseItem')
        expense_cost = data.get('ExpenseCost')
        
        
      
        try:
            user = UserDetail.objects.get(id=user_id)
        except UserDetail.DoesNotExist:
            return JsonResponse({'message': 'User not found'}, status=404)
        
       
        expense = Expense.objects.create(
            UserId=user,
            ExpenseDate=expense_date,
            ExpenseItem=expense_item,
            ExpenseCost=expense_cost
        )
        

        return JsonResponse({
            'message': 'Added Successfully',
            'expense_id': expense.id
        }, status=201)

    except Exception as e:
        return JsonResponse({
            'message': 'Invalid date',
            'error': str(e)
        }, status=400)
        
@csrf_exempt
def manage_expense(request,user_id):
    if request.method == "GET":
       expenses=Expense.objects.filter(UserId=user_id) 
       expense_list=list(expenses.values())
       return JsonResponse(expense_list,safe=False)      

@csrf_exempt
def update_expense(request,expense_id):
    if request.method == "PUT":
        data = json.loads(request.body)
        try:
            expense=Expense.objects.get(id=expense_id) 
            expense.ExpenseDate=data.get('ExpenseDate',expense.ExpenseDate)
            expense.ExpenseItem=data.get('ExpenseItem',expense.ExpenseItem)
            expense.ExpenseCost=data.get('ExpenseCost',expense.ExpenseCost)
            expense.save()
            return JsonResponse({'message':'Expense updated successfully'},status=200)
        except:
           return JsonResponse({'message':'Expense not found'},status=400) 
       
@csrf_exempt
def delete_expense(request,expenseId):
    if request.method == "DELETE":
        try:
            expense=Expense.objects.get(id=expenseId) 
           
            expense.delete()
            return JsonResponse({'message':'Expense updated successfully'},status=200)
        except:
           return JsonResponse({'message':'Expense not found'},status=400) 
       
@csrf_exempt
def search_expense(request,user_id):
    if request.method == "GET":
       from_date=request.GET.get('from')
       to_date=request.GET.get('to')
       expenses=Expense.objects.filter(UserId=user_id,ExpenseDate__range=[from_date,to_date]) 
       expense_list=list(expenses.values())
       agg=expenses.aggregate(Sum('ExpenseCost'))
       total=agg['ExpenseCost__sum'] or 0
       return JsonResponse({'expenses':expense_list,'total':total})

@csrf_exempt
def change_password(request,user_id):
    if request.method == "POST":
        data = json.loads(request.body)
        old_password = data.get('oldPassword')
        new_password = data.get('newPassword')
        try:
            user = UserDetail.objects.get(id=user_id)
            if user.Password!=old_password:
                return JsonResponse({'message':'Old password is incorrect'},status=400)
            user.Password=new_password
            user.save()
            return JsonResponse({'message':'Passowrd changed successfully'},status=200)
            
        except :
            return JsonResponse({'message': 'UserNotFound' }, status=404)