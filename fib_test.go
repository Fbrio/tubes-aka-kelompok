package main

import (
	"math"
	"testing"
)

func TestFib(t *testing.T) {
	if fibIter(40) != 102334155 || fibRec(25) != fibIter(25) {
		t.Fatal("nilai F salah")
	}
	if fibBig(100).String() != "354224848179261915075" {
		t.Fatal("fibBig salah")
	}
	if callsRec(20) != 21891 || math.Abs(nStar(2506603)-32.29) > 0.01 {
		t.Fatal("rumus salah")
	}
}
