<script setup>

    const pro=[
        {id:1,title:"abc",price:10,rate:4}
        {id:1,title:"abc",price:10,rate:4}
        {id:1,title:"abc",price:10,rate:4}
        {id:1,title:"abc",price:10,rate:4}
    ]

</script>

<template>

    <div class="container">
        <div class="cards">
            <img src="https://i.pinimg.com/736x/7b/31/e4/7b31e419fe9bef125abbb97c5b35199f.jpg" alt="">
            <div class="card-bady">
                <div class="">
                    <h2>Chicago</h2>
                    <h2>{{ v[''] }}</h2>
                </div>
                <div class="price">
                    <h2>100$</h2>
                </div>
            </div>
        </div>
        
    </div>
</template>

<style>
.container{

    background-color: red;
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
}
.cards{
    background-color: blue;
    width: 300px;
    height: 400px;
}
.cards img{
    height: 50%;
    width: 50%;
    margin: 10px;
}
h2{
    background-color: black;
    margin: 0;

}

</style>