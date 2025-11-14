"use client"

import React, { useState } from "react"
import {
  DollarSign,
  Plus,
  Receipt,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Expense, Budget, BudgetCategory } from "@/types/projects"

interface ExpenseTrackerProps {
  projectId: string
  budget: Budget
  expenses: Expense[]
  onAddExpense?: (expense: Partial<Expense>) => void
  onApproveExpense?: (expenseId: string) => void
  onRejectExpense?: (expenseId: string) => void
}

export function ExpenseTracker({
  projectId,
  budget,
  expenses = [],
  onAddExpense,
  onApproveExpense,
  onRejectExpense,
}: ExpenseTrackerProps) {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [formData, setFormData] = useState({
    amount: "",
    categoryId: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    billable: true,
  })

  const handleSubmit = () => {
    const amount = parseFloat(formData.amount)
    if (isNaN(amount) || amount <= 0 || !formData.description) return

    onAddExpense?.({
      projectId,
      amount,
      categoryId: formData.categoryId || undefined,
      description: formData.description,
      date: new Date(formData.date),
      billable: formData.billable,
      status: "pending",
      submittedBy: "current-user",
      currency: budget.currency,
    })

    setFormData({
      amount: "",
      categoryId: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      billable: true,
    })
    setShowAddDialog(false)
  }

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const approvedExpenses = expenses
    .filter((e) => e.status === "approved")
    .reduce((sum, exp) => sum + exp.amount, 0)
  const pendingExpenses = expenses
    .filter((e) => e.status === "pending")
    .reduce((sum, exp) => sum + exp.amount, 0)

  const getStatusIcon = (status: Expense["status"]) => {
    switch (status) {
      case "approved":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusBadge = (status: Expense["status"]) => {
    const variants: Record<Expense["status"], "default" | "secondary" | "destructive"> = {
      approved: "default",
      pending: "secondary",
      rejected: "destructive",
    }
    return (
      <Badge variant={variants[status]} className="capitalize">
        {status}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {totalExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((totalExpenses / budget.total) * 100).toFixed(1)}% of budget
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {approvedExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {expenses.filter((e) => e.status === "approved").length} expenses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {pendingExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {expenses.filter((e) => e.status === "pending").length} awaiting approval
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Add Expense Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Expense History</h3>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record New Expense</DialogTitle>
              <DialogDescription>
                Add a new expense to this project
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Amount ({budget.currency})</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                />
              </div>

              {budget.categories && budget.categories.length > 0 && (
                <div>
                  <Label>Category</Label>
                  <Select
                    value={formData.categoryId}
                    onValueChange={(value) =>
                      setFormData({ ...formData, categoryId: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {budget.categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label>Description</Label>
                <Textarea
                  placeholder="What was this expense for?"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div>
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="billable"
                  checked={formData.billable}
                  onChange={(e) =>
                    setFormData({ ...formData, billable: e.target.checked })
                  }
                  className="rounded"
                />
                <Label htmlFor="billable" className="cursor-pointer">
                  Billable to client
                </Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>Submit Expense</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Expenses Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No expenses recorded yet
                </TableCell>
              </TableRow>
            ) : (
              expenses.map((expense) => {
                const category = budget.categories?.find(
                  (c) => c.id === expense.categoryId
                )
                return (
                  <TableRow key={expense.id}>
                    <TableCell className="text-sm">
                      {expense.date.toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-sm">
                          {expense.description}
                        </div>
                        {expense.billable && (
                          <Badge variant="outline" className="text-xs mt-1">
                            Billable
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {category?.name || "Uncategorized"}
                    </TableCell>
                    <TableCell className="font-medium">
                      {expense.currency} {expense.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(expense.status)}</TableCell>
                    <TableCell>
                      {expense.status === "pending" && (
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onApproveExpense?.(expense.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onRejectExpense?.(expense.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
