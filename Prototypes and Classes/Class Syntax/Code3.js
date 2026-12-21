// static

class MathUtil {
    static double(n) {
        return n * 2;
    }
}

console.log(MathUtil.double(4))         // Output> 8
console.log(new MathUtil().double);     // Output> undefined: static lives on class not instance

class MyMathUtility extends MathUtil {
    static getDouble(n) {
        return super.double(n);
    }
}

console.log(MyMathUtility.getDouble(5)); // Output> 10