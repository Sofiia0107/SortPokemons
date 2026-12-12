$('.result').hide()

$('.btn').click(function(){
    $('.btn').attr('disable', true)
    $.ajax('https://bored.api.lewagon.com/api/activity/', {
        success: function(result){
            $('.result').show()
            $('.result').html(`
                <p>Activity: ${result.activity}</p>
                <p>Price: ${result.price}</p>
                <p>Type: ${result.type}</p>
            `)
            $('.btn').attr('disabled', false)
            $('.btn').html('Randomize again')
        },
        error: function(xhr){
            console.log(xhr.statusText)
            $('.btn').attr('disabled', false)
        }
    })
})