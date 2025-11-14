"use client"

import React from "react"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  PieChart as PieChartIcon,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ExpenseTracker } from "./expense-tracker"
import type { Budget, Expense, BudgetCategory } from "@/types/projects"

interface BudgetTabProps {
  projectId: string
  budget: Budget
  expenses?: Expense[]
  onAddExpense?: (expense: Partial<Expense>) => void
  onApproveExpense?: (expenseId: string) => void
  onRejectExpense?: (expenseId: string) => void
}

export function BudgetTab({
  projectId,
  budget,
  expenses = [],
  onAddExpense,
  onApproveExpense,
  onRejectExpense,
}: BudgetTabProps) {
  const utilizationPercentage = (budget.spent / budget.total) * 100
  const isOverBudget = budget.isOverBudget
  const isNearLimit = utilizationPercentage >= (budget.alertThreshold || 80)

  return (
    <div className="space-y-6">
      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {budget.total.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {budget.type === "fixed" ? "Fixed" : "Time & Materials"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {budget.spent.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {utilizationPercentage.toFixed(1)}% utilized
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {budget.currency} {budget.remaining.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Available to spend
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
            <PieChartIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isOverBudget ? (
              <Badge variant="destructive" className="text-sm">
                Over Budget
              </Badge>
            ) : isNearLimit ? (
              <Badge variant="secondary" className="text-sm bg-yellow-500/10 text-yellow-500">
                Near Limit
              </Badge>
            ) : (
              <Badge variant="default" className="text-sm bg-green-500/10 text-green-500">
                On Track
              </Badge>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              Last updated {budget.lastUpdated.toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Utilization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Overall Progress</span>
              <span className={isOverBudget ? "text-destructive font-semibold" : "font-medium"}>
                {utilizationPercentage.toFixed(1)}%
              </span>
            </div>
            <Progress
              value={Math.min(utilizationPercentage, 100)}
              className={isOverBudget ? "bg-destructive/20" : isNearLimit ? "bg-yellow-500/20" : ""}
            />
          </div>

          {isOverBudget && (
            <div className="flex items-start gap-2 p-3 bg-destructive/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-destructive">Budget Exceeded</div>
                <div className="text-muted-foreground mt-1">
                  Spending has exceeded the allocated budget by{" "}
                  {budget.currency} {(budget.spent - budget.total).toLocaleString()}
                </div>
              </div>
            </div>
          )}

          {!isOverBudget && isNearLimit && (
            <div className="flex items-start gap-2 p-3 bg-yellow-500/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-yellow-500">Approaching Budget Limit</div>
                <div className="text-muted-foreground mt-1">
                  You've used {utilizationPercentage.toFixed(1)}% of the allocated budget.
                  Please monitor spending carefully.
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      {budget.categories && budget.categories.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Budget by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {budget.categories.map((category) => {
                const categoryUtilization = (category.spent / category.allocated) * 100
                const isCategoryOver = category.spent > category.allocated

                return (
                  <div key={category.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-sm">{category.name}</div>
                        {category.description && (
                          <div className="text-xs text-muted-foreground">
                            {category.description}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {budget.currency} {category.spent.toLocaleString()} /{" "}
                          {category.allocated.toLocaleString()}
                        </div>
                        <div
                          className={`text-xs ${
                            isCategoryOver ? "text-destructive" : "text-muted-foreground"
                          }`}
                        >
                          {categoryUtilization.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    <Progress
                      value={Math.min(categoryUtilization, 100)}
                      className={isCategoryOver ? "bg-destructive/20" : ""}
                    />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Expense Tracker */}
      <ExpenseTracker
        projectId={projectId}
        budget={budget}
        expenses={expenses}
        onAddExpense={onAddExpense}
        onApproveExpense={onApproveExpense}
        onRejectExpense={onRejectExpense}
      />
    </div>
  )
}
